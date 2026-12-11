
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import Icon from '../components/Icon';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import { SubjectChip } from '../components/Badges';

import { useToast } from '../context/ToastContext';

import {
  addNote,
  updateNote,
  deleteNote,
  selectNotes
} from '../features/notes/notesSlice';

import { selectSubjects } from '../features/subjects/subjectsSlice';
import { formatDate } from '../utils/helpers';

import '../styles/notes.css';

const EMPTY = {
  title: '',
  content: '',
  subjectId: ''
};

export default function Notes() {

  const dispatch = useDispatch();
  const { notify } = useToast();

  const [params, setParams] = useSearchParams();

  // Récupérer les données
  const user = useSelector(state => state.auth.currentUser);
  const notes = useSelector(selectNotes);
  const subjects = useSelector(selectSubjects);

  // Variables
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState('');
  const [toDelete, setToDelete] = useState(null);

  // Ouvrir le formulaire d'ajout
  const openCreate = () => {

    setEditing(null);
    setForm(EMPTY);
    setError('');
    setModalOpen(true);

  };

  // Ouvrir le formulaire de modification
  const openEdit = (note) => {

    setEditing(note);

    setForm({
      title: note.title,
      content: note.content,
      subjectId: note.subjectId || ''
    });

    setError('');
    setModalOpen(true);

  };

  // Ouvrir automatiquement le formulaire
  useEffect(() => {

    if (params.get('new')) {

      openCreate();

      setParams({}, { replace: true });

    }

  }, [params, setParams]);

  // Ajouter ou modifier une note
  const handleSubmit = (e) => {

    e.preventDefault();

    const title = form.title.trim();
    const content = form.content.trim();

    if (title.length < 2) {
      setError('Le titre doit contenir au moins 2 caractères.');
      return;
    }

    if (content === '') {
      setError('Le contenu de la note est obligatoire.');
      return;
    }

    const data = {
      ...form,
      title: title,
      content: content
    };

    if (editing) {

      dispatch(updateNote({
        id: editing.id,
        ...data
      }));

      notify('Note modifiée avec succès.');

    } else {

      dispatch(addNote({
        ...data,
        userId: user.id
      }));

      notify('Note créée avec succès.');

    }

    setModalOpen(false);

  };

  // Supprimer une note
  const confirmDelete = () => {

    dispatch(deleteNote(toDelete.id));

    notify('Note supprimée.');

    setToDelete(null);

  };

  // Trouver une matière
  const subjectOf = (id) => {

    return subjects.find(s => s.id === id);

  };

  // Rechercher et filtrer les notes
  const visible = notes.filter(note => {

    const q = search.trim().toLowerCase();

    const text = (note.title + ' ' + note.content).toLowerCase();

    const okSearch = text.includes(q);

    let okFilter = true;

    if (filter === 'none') {
      okFilter = !note.subjectId;
    }
    else if (filter !== 'all') {
      okFilter = note.subjectId === filter;
    }

    return okSearch && okFilter;

  });

  // Trier les notes par date
  visible.sort((a, b) => {

    return new Date(b.updatedAt) - new Date(a.updatedAt);

  });

  // Regrouper les notes par matière
  const groups = [];

  if (filter === 'all') {

    subjects.forEach(subject => {

      const list = visible.filter(note => note.subjectId === subject.id);

      if (list.length > 0) {

        groups.push({
          key: subject.id,
          subject: subject,
          notes: list
        });

      }

    });

    // Notes sans matière
    const orphan = visible.filter(note => {

      return !note.subjectId || !subjectOf(note.subjectId);

    });

    if (orphan.length > 0) {

      groups.push({
        key: 'none',
        subject: null,
        notes: orphan
      });

    }

  } else {

    groups.push({
      key: filter,
      subject: subjectOf(filter) || null,
      notes: visible,
      plain: true
    });

  }

  // Afficher une note
  const renderCard = (note) => {

    return (

      <article
        key={note.id}
        className="note-card"
        style={{
          '--c': subjectOf(note.subjectId)?.color || '#cfc7d8'
        }}
      >

        <div className="note-top">

          <h3>{note.title}</h3>

          <div className="card-actions">

            <button
              className="icon-btn"
              onClick={() => openEdit(note)}
              aria-label="Modifier"
            >
              <Icon name="edit" size={17} />
            </button>

            <button
              className="icon-btn danger"
              onClick={() => setToDelete(note)}
              aria-label="Supprimer"
            >
              <Icon name="trash" size={17} />
            </button>

          </div>

        </div>

        <p className="note-content">
          {note.content}
        </p>

        <div className="note-foot">

          <SubjectChip subject={subjectOf(note.subjectId)} />

          <small>
            <Icon name="clock" size={12} />
            Modifiée le {formatDate(note.updatedAt)}
          </small>

        </div>

      </article>

    );

  };

  return (

    <div>

      {/* En-tête */}
      <div className="page-head">

        <div>
          <h2>Notes</h2>
          <p>Vos cours, idées et résumés au même endroit.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={openCreate}
        >
          <Icon name="plus" size={16} />
          Créer une note
        </button>

      </div>

      {/* Recherche */}
      <div className="toolbar">

        <div className="search-box">

          <Icon name="search" size={18} />

          <input
            type="search"
            placeholder="Rechercher une note…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>

      {/* Filtres */}
      {notes.length > 0 && (

        <div className="chips">

          <button
            className={`chip ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Toutes
          </button>

          {subjects.map(subject => (

            <button
              key={subject.id}
              className={`chip ${filter === subject.id ? 'active' : ''}`}
              onClick={() => setFilter(subject.id)}
            >
              <i style={{ background: subject.color }} />
              {subject.name}
            </button>

          ))}

          <button
            className={`chip ${filter === 'none' ? 'active' : ''}`}
            onClick={() => setFilter('none')}
          >
            Sans matière
          </button>

        </div>

      )}

      {/* Liste des notes */}
      {notes.length === 0 ? (

        <EmptyState
          icon="note"
          title="Aucune note"
          text="Créez votre première note pour garder vos cours sous la main."
          actionLabel="Créer une note"
          onAction={openCreate}
        />

      ) : visible.length === 0 ? (

        <EmptyState
          icon="search"
          title="Aucun résultat"
          text="Aucune note ne correspond à votre recherche."
        />

      ) : (

        groups.map(group => (

          <section key={group.key} className="note-group">

            {!group.plain && (

              <h4 className="group-title">

                <i
                  style={{
                    background: group.subject?.color || '#cfc7d8'
                  }}
                />

                {group.subject ? group.subject.name : 'Sans matière'}

                <span>({group.notes.length})</span>

              </h4>

            )}

            <div className="notes-grid">

              {group.notes.map(note => renderCard(note))}

            </div>

          </section>

        ))

      )}

      {/* Modal d'ajout et modification */}
      <Modal
        open={modalOpen}
        title={editing ? 'Modifier la note' : 'Nouvelle note'}
        onClose={() => setModalOpen(false)}
      >

        <form onSubmit={handleSubmit} noValidate>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          {/* Titre */}
          <div className="field">

            <label htmlFor="n-title">Titre *</label>

            <input
              id="n-title"
              className="input"
              value={form.title}
              onChange={(e) => setForm({
                ...form,
                title: e.target.value
              })}
              placeholder="Ex : Résumé du chapitre 3"
              autoFocus
            />

          </div>

          {/* Matière */}
          <div className="field">

            <label htmlFor="n-subject">
              Matière (optionnel)
            </label>

            <select
              id="n-subject"
              className="input"
              value={form.subjectId}
              onChange={(e) => setForm({
                ...form,
                subjectId: e.target.value
              })}
            >

              <option value="">Aucune matière</option>

              {subjects.map(subject => (

                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>

              ))}

            </select>

          </div>

          {/* Contenu */}
          <div className="field">

            <label htmlFor="n-content">Contenu *</label>

            <textarea
              id="n-content"
              className="input"
              rows="7"
              value={form.content}
              onChange={(e) => setForm({
                ...form,
                content: e.target.value
              })}
              placeholder="Écrivez votre note ici…"
            />

          </div>

          {/* Boutons */}
          <div className="form-actions">

            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setModalOpen(false)}
            >
              Annuler
            </button>

            <button
              type="submit"
              className="btn btn-primary"
            >
              {editing ? 'Enregistrer' : 'Créer'}
            </button>

          </div>

        </form>

      </Modal>

      {/* Confirmation de suppression */}
      <ConfirmDialog

        open={!!toDelete}

        message={
          toDelete
            ? `Supprimer la note « ${toDelete.title} » ? Cette action est définitive.`
            : ''
        }

        onConfirm={confirmDelete}

        onCancel={() => setToDelete(null)}

      />

    </div>

  );

}
