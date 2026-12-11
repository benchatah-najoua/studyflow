import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Icon from '../components/Icon';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import { useToast } from '../context/ToastContext';
import { addSubject, updateSubject, deleteSubject, selectSubjects } from '../features/subjects/subjectsSlice';
import { selectTasks } from '../features/tasks/tasksSlice';
import { selectNotes } from '../features/notes/notesSlice';
import { COLORS, formatDate } from '../utils/helpers';
import '../styles/subjects.css';

const EMPTY = { name: '', description: '', teacher: '', color: COLORS[0] };

export default function Subjects() {
  const dispatch = useDispatch();
  const { notify } = useToast();
  const [params, setParams] = useSearchParams();
  const user = useSelector((s) => s.auth.currentUser);
  const subjects = useSelector(selectSubjects);
  const tasks = useSelector(selectTasks);
  const notes = useSelector(selectNotes);

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [toDelete, setToDelete] = useState(null);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setError(''); setModalOpen(true); };
  const openEdit = (s) => {
    setEditing(s);
    setForm({ name: s.name, description: s.description || '', teacher: s.teacher || '', color: s.color });
    setError('');
    setModalOpen(true);
  };

  // Ouverture automatique depuis les actions rapides (?new=1)
  useEffect(() => {
    if (params.get('new')) {
      openCreate();
      setParams({}, { replace: true });
    }
  }, [params, setParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    if (name.length < 2) return setError('Le nom de la matière doit contenir au moins 2 caractères.');
    if (subjects.some((s) => s.name.toLowerCase() === name.toLowerCase() && s.id !== editing?.id))
      return setError('Une matière portant ce nom existe déjà.');
    const data = { ...form, name, description: form.description.trim(), teacher: form.teacher.trim() };
    if (editing) {
      dispatch(updateSubject({ id: editing.id, ...data }));
      notify('Matière modifiée avec succès.');
    } else {
      dispatch(addSubject(data, user.id));
      notify('Matière ajoutée avec succès.');
    }
    setModalOpen(false);
  };

  const confirmDelete = () => {
    dispatch(deleteSubject(toDelete.id));
    notify('Matière supprimée.');
    setToDelete(null);
  };

  const filtered = subjects.filter((s) =>
    `${s.name} ${s.description} ${s.teacher}`.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <div>
      <div className="page-head">
        <div>
          <h2>Matières</h2>
          <p>Organisez vos cours par matière.</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}><Icon name="plus" size={16} /> Ajouter une matière</button>
      </div>

      <div className="toolbar">
        <div className="search-box">
          <Icon name="search" size={18} />
          <input type="search" placeholder="Rechercher une matière…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      {subjects.length === 0 ? (
        <EmptyState icon="book" title="Aucune matière" text="Commencez par ajouter vos matières (Mathématiques, Français…)." actionLabel="Ajouter une matière" onAction={openCreate} />
      ) : filtered.length === 0 ? (
        <EmptyState icon="search" title="Aucun résultat" text="Aucune matière ne correspond à votre recherche." />
      ) : (
        <div className="subjects-grid">
          {filtered.map((s) => (
            <article key={s.id} className="subject-card" style={{ '--c': s.color }}>
              <div className="subject-top">
                <span className="subject-dot"><Icon name="book" size={20} /></span>
                <div className="card-actions">
                  <button className="icon-btn" onClick={() => openEdit(s)} aria-label="Modifier"><Icon name="edit" size={17} /></button>
                  <button className="icon-btn danger" onClick={() => setToDelete(s)} aria-label="Supprimer"><Icon name="trash" size={17} /></button>
                </div>
              </div>
              <h3>{s.name}</h3>
              <p className="subject-desc">{s.description || 'Aucune description.'}</p>
              {s.teacher && <p className="subject-teacher"><Icon name="user2" size={14} /> {s.teacher}</p>}
              <div className="subject-foot">
                <span>{tasks.filter((t) => t.subjectId === s.id).length} tâche(s)</span>
                <span>{notes.filter((n) => n.subjectId === s.id).length} note(s)</span>
                <span>Créée le {formatDate(s.createdAt)}</span>
              </div>
            </article>
          ))}
        </div>
      )}

      <Modal open={modalOpen} title={editing ? 'Modifier la matière' : 'Nouvelle matière'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} noValidate>
          {error && <div className="alert alert-error">{error}</div>}
          <div className="field">
            <label htmlFor="s-name">Nom de la matière *</label>
            <input id="s-name" className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Ex : Mathématiques" autoFocus />
          </div>
          <div className="field">
            <label htmlFor="s-desc">Description</label>
            <textarea id="s-desc" className="input" rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Quelques mots sur cette matière…" />
          </div>
          <div className="field">
            <label htmlFor="s-teacher">Enseignant(e) (optionnel)</label>
            <input id="s-teacher" className="input" value={form.teacher} onChange={(e) => setForm({ ...form, teacher: e.target.value })} placeholder="Nom de l'enseignant(e)" />
          </div>
          <div className="field">
            <label>Couleur</label>
            <div className="swatches">
              {COLORS.map((c) => (
                <button type="button" key={c} className={`swatch ${form.color === c ? 'active' : ''}`} style={{ background: c }} onClick={() => setForm({ ...form, color: c })} aria-label={`Couleur ${c}`} />
              ))}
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
        message={toDelete ? `Supprimer la matière « ${toDelete.name} » ? Ses tâches et notes seront conservées mais détachées de cette matière.` : ''}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
