import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Icon from '../components/Icon';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import { SubjectChip } from '../components/Badges';
import { useToast } from '../context/ToastContext';
import { addNote, updateNote, deleteNote, selectNotes } from '../features/notes/notesSlice';
import { selectSubjects } from '../features/subjects/subjectsSlice';
import { formatDate } from '../utils/helpers';
import '../styles/notes.css';

const EMPTY = { title: '', content: '', subjectId: '' };

export default function Notes() {
  const dispatch = useDispatch();
  const { notify } = useToast();
  const [params, setParams] = useSearchParams();
  const user = useSelector((s) => s.auth.currentUser);
  const notes = useSelector(selectNotes);
  const subjects = useSelector(selectSubjects);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // all | none | subjectId
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [toDelete, setToDelete] = useState(null);

  const openCreate = () => { setEditing(null); setForm(EMPTY); setError(''); setModalOpen(true); };
  const openEdit = (n) => {
    setEditing(n);
    setForm({ title: n.title, content: n.content, subjectId: n.subjectId || '' });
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
    if (!form.content.trim()) return setError('Le contenu de la note est obligatoire.');
    const data = { ...form, title, content: form.content.trim() };
    if (editing) {
      dispatch(updateNote({ id: editing.id, ...data }));
      notify('Note modifiée avec succès.');
    } else {
      dispatch(addNote(data, user.id));
      notify('Note créée avec succès.');
    }
    setModalOpen(false);
  };

  const confirmDelete = () => {
    dispatch(deleteNote(toDelete.id));
    notify('Note supprimée.');
    setToDelete(null);
  };

  const subjectOf = (id) => subjects.find((s) => s.id === id);

  const visible = notes
    .filter((n) => {
      const q = search.trim().toLowerCase();
      const okSearch = !q || `${n.title} ${n.content}`.toLowerCase().includes(q);
      const okFilter = filter === 'all' || (filter === 'none' ? !n.subjectId : n.subjectId === filter);
      return okSearch && okFilter;
    })
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

  // Regroupement par matière quand « Toutes » est sélectionné
  const groups = [];
  if (filter === 'all') {
    subjects.forEach((s) => {
      const list = visible.filter((n) => n.subjectId === s.id);
      if (list.length) groups.push({ key: s.id, subject: s, notes: list });
    });
    const orphan = visible.filter((n) => !n.subjectId || !subjectOf(n.subjectId));
    if (orphan.length) groups.push({ key: 'none', subject: null, notes: orphan });
  } else {
    groups.push({ key: filter, subject: subjectOf(filter) || null, notes: visible, plain: true });
  }

  const renderCard = (n) => (
    <article key={n.id} className="note-card" style={{ '--c': subjectOf(n.subjectId)?.color || '#cfc7d8' }}>
      <div className="note-top">
        <h3>{n.title}</h3>
        <div className="card-actions">
          <button className="icon-btn" onClick={() => openEdit(n)} aria-label="Modifier"><Icon name="edit" size={17} /></button>
          <button className="icon-btn danger" onClick={() => setToDelete(n)} aria-label="Supprimer"><Icon name="trash" size={17} /></button>
        </div>
      </div>
      <p className="note-content">{n.content}</p>
      <div className="note-foot">
        <SubjectChip subject={subjectOf(n.subjectId)} />
        <small><Icon name="clock" size={12} /> Modifiée le {formatDate(n.updatedAt)}</small>
      </div>
    </article>
  );

  return (
    <div>
      <div className="page-head">
        <div>
          <h2>Notes</h2>
          <p>Vos cours, idées et résumés au même endroit.</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}><Icon name="plus" size={16} /> Créer une note</button>
      </div>

      <div className="toolbar">
        <div className="search-box">
          <Icon name="search" size={18} />
          <input type="search" placeholder="Rechercher une note…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      {notes.length > 0 && (
        <div className="chips">
          <button className={`chip ${filter === 'all' ? 'active' : ''}`} onClick={() => setFilter('all')}>Toutes</button>
          {subjects.map((s) => (
            <button key={s.id} className={`chip ${filter === s.id ? 'active' : ''}`} onClick={() => setFilter(s.id)}>
              <i style={{ background: s.color }} /> {s.name}
            </button>
          ))}
          <button className={`chip ${filter === 'none' ? 'active' : ''}`} onClick={() => setFilter('none')}>Sans matière</button>
        </div>
      )}

      {notes.length === 0 ? (
        <EmptyState icon="note" title="Aucune note" text="Créez votre première note pour garder vos cours sous la main." actionLabel="Créer une note" onAction={openCreate} />
      ) : visible.length === 0 ? (
        <EmptyState icon="search" title="Aucun résultat" text="Aucune note ne correspond à votre recherche." />
      ) : (
        groups.map((g) => (
          <section key={g.key} className="note-group">
            {!g.plain && (
              <h4 className="group-title">
                <i style={{ background: g.subject?.color || '#cfc7d8' }} />
                {g.subject ? g.subject.name : 'Sans matière'} <span>({g.notes.length})</span>
              </h4>
            )}
            <div className="notes-grid">{g.notes.map(renderCard)}</div>
          </section>
        ))
      )}

      <Modal open={modalOpen} title={editing ? 'Modifier la note' : 'Nouvelle note'} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSubmit} noValidate>
          {error && <div className="alert alert-error">{error}</div>}
          <div className="field">
            <label htmlFor="n-title">Titre *</label>
            <input id="n-title" className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Ex : Résumé du chapitre 3" autoFocus />
          </div>
          <div className="field">
            <label htmlFor="n-subject">Matière (optionnel)</label>
            <select id="n-subject" className="input" value={form.subjectId} onChange={(e) => setForm({ ...form, subjectId: e.target.value })}>
              <option value="">Aucune matière</option>
              {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="n-content">Contenu *</label>
            <textarea id="n-content" className="input" rows="7" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} placeholder="Écrivez votre note ici…" />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>Annuler</button>
            <button type="submit" className="btn btn-primary">{editing ? 'Enregistrer' : 'Créer'}</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        message={toDelete ? `Supprimer la note « ${toDelete.title} » ? Cette action est définitive.` : ''}
        onConfirm={confirmDelete}
        onCancel={() => setToDelete(null)}
      />
    </div>
  );
}
