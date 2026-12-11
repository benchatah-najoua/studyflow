import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Icon from '../components/Icon';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import { PriorityBadge, StatusBadge, SubjectChip } from '../components/Badges';
import { useToast } from '../context/ToastContext';
import { addTask, updateTask, deleteTask, toggleTaskCompleted, selectTasks } from '../features/tasks/tasksSlice';
import { selectSubjects } from '../features/subjects/subjectsSlice';
import { PRIORITIES, STATUSES, formatDate, isOverdue } from '../utils/helpers';
import '../styles/tasks.css';

const EMPTY = { title: '', description: '', subjectId: '', dueDate: '', priority: 'medium', status: 'pending' };

export default function Tasks() {
  const dispatch = useDispatch();
  const { notify } = useToast();
  const [params, setParams] = useSearchParams();
  const user = useSelector((s) => s.auth.currentUser);
  const tasks = useSelector(selectTasks);
  const subjects = useSelector(selectSubjects);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sort, setSort] = useState('asc');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [toDelete, setToDelete] = useState(null);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setError(''); setModalOpen(true); };
  const openEdit = (t) => {
    setEditing(t);
    setForm({ title: t.title, description: t.description || '', subjectId: t.subjectId || '', dueDate: t.dueDate || '', priority: t.priority, status: t.status });
    setError('');
    setModalOpen(true);
  };

  useEffect(() => {
    if (params.get('new')) {
      openCreate();
      setParams({}, { replace: true });
    }
  }, [params, setParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    if (title.length < 2) return setError('Le titre doit contenir au moins 2 caractères.');
    if (!form.dueDate) return setError("Veuillez choisir une date d'échéance.");
    const data = { ...form, title, description: form.description.trim() };
    if (editing) {
      dispatch(updateTask({ id: editing.id, ...data }));
      notify('Tâche modifiée avec succès.');
    } else {
      dispatch(addTask(data, user.id));
      notify('Tâche ajoutée avec succès.');
    }
    setModalOpen(false);
  };

  const confirmDelete = () => {
    dispatch(deleteTask(toDelete.id));
    notify('Tâche supprimée.');
    setToDelete(null);
  };

  const subjectOf = (id) => subjects.find((s) => s.id === id);

  const visible = tasks
    .filter((t) => {
      const q = search.trim().toLowerCase();
      const okSearch = !q || `${t.title} ${t.description}`.toLowerCase().includes(q);
      const okStatus = statusFilter === 'all' || t.status === statusFilter;
      const okPriority = priorityFilter === 'all' || t.priority === priorityFilter;
      return okSearch && okStatus && okPriority;
    })
    .sort((a, b) => {
      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return sort === 'asc' ? a.dueDate.localeCompare(b.dueDate) : b.dueDate.localeCompare(a.dueDate);
    });

  return (
    <div>
      <div className="page-head">
        <div>
          <h2>Tâches</h2>
          <p>Suivez vos devoirs et vos échéances.</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}><Icon name="plus" size={16} /> Ajouter une tâche</button>
      </div>

      <div className="toolbar">
        <div className="search-box">
          <Icon name="search" size={18} />
          <input type="search" placeholder="Rechercher une tâche…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="input select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filtrer par statut">
          <option value="all">Tous les statuts</option>
          {Object.entries(STATUSES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select className="input select" value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} aria-label="Filtrer par priorité">
          <option value="all">Toutes les priorités</option>
          {Object.entries(PRIORITIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select className="input select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Trier par date">
          <option value="asc">Échéance : proche → lointaine</option>
          <option value="desc">Échéance : lointaine → proche</option>
        </select>
      </div>

      {tasks.length === 0 ? (
        <EmptyState icon="tasks" title="Aucune tâche" text="Ajoutez vos devoirs et révisions pour ne rien oublier." actionLabel="Ajouter une tâche" onAction={openCreate} />
      ) : visible.length === 0 ? (
        <EmptyState icon="search" title="Aucun résultat" text="Aucune tâche ne correspond à vos filtres." />
      ) : (
        <ul className="task-list">
          {visible.map((t) => {
            const late = isOverdue(t);
            return (
              <li key={t.id} className={`task-item ${late ? 'overdue' : ''} ${t.status === 'completed' ? 'is-done' : ''}`}>
                <button
                  className={`check ${t.status === 'completed' ? 'checked' : ''}`}
                  onClick={() => { dispatch(toggleTaskCompleted(t.id)); notify(t.status === 'completed' ? 'Tâche remise en attente.' : 'Bravo, tâche terminée ! 🎉'); }}
                  aria-label={t.status === 'completed' ? 'Marquer comme à faire' : 'Marquer comme terminée'}
                >
                  {t.status === 'completed' && <Icon name="check" size={15} />}
                </button>
                <div className="task-main">
                  <strong className="task-title">{t.title}</strong>
                  {t.description && <p className="task-desc">{t.description}</p>}
                  <div className="meta-line">
                    <SubjectChip subject={subjectOf(t.subjectId)} />
                    <span className={`due ${late ? 'text-danger' : ''}`}><Icon name="calendar" size={13} /> {formatDate(t.dueDate)}</span>
                    {late && <span className="badge badge-overdue"><Icon name="alert" size={12} /> En retard</span>}
                  </div>
                </div>
                <div className="task-side">
                  <PriorityBadge value={t.priority} />
                  <StatusBadge value={t.status} />
                  <div className="card-actions">
                    <button className="icon-btn" onClick={() => openEdit(t)} aria-label="Modifier"><Icon name="edit" size={17} /></button>
                    <button className="icon-btn danger" onClick={() => setToDelete(t)} aria-label="Supprimer"><Icon name="trash" size={17} /></button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Modal open={modalOpen} title={editing ? 'Modifier la tâche' : 'Nouvelle tâche'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} noValidate>
          {error && <div className="alert alert-error">{error}</div>}
          <div className="field">
            <label htmlFor="t-title">Titre *</label>
            <input id="t-title" className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Ex : Exercices de maths" autoFocus />
          </div>
          <div className="field">
            <label htmlFor="t-desc">Description</label>
            <textarea id="t-desc" className="input" rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="t-subject">Matière</label>
              <select id="t-subject" className="input" value={form.subjectId} onChange={(e) => setForm({ ...form, subjectId: e.target.value })}>
                <option value="">Aucune matière</option>
                {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              {subjects.length === 0 && <small className="hint">Pas encore de matière. <Link to="/matieres?new=1">En créer une</Link></small>}
            </div>
            <div className="field">
              <label htmlFor="t-due">Date d'échéance *</label>
              <input id="t-due" type="date" className="input" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="t-priority">Priorité</label>
              <select id="t-priority" className="input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                {Object.entries(PRIORITIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="t-status">Statut</label>
              <select id="t-status" className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                {Object.entries(STATUSES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>Annuler</button>
            <button type="submit" className="btn btn-primary">{editing ? 'Enregistrer' : 'Ajouter'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        message={toDelete ? `Supprimer la tâche « ${toDelete.title} » ? Cette action est définitive.` : ''}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
