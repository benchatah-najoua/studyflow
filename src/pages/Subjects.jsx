
import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import Icon from '../components/Icon';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';

import { useToast } from '../context/ToastContext';

import {
  addSubject,
  updateSubject,
  deleteSubject,
  selectSubjects
} from '../features/subjects/subjectsSlice';

import { selectTasks } from '../features/tasks/tasksSlice';
import { selectNotes } from '../features/notes/notesSlice';

import { COLORS, formatDate } from '../utils/helpers';

import '../styles/subjects.css';

const EMPTY = {
  name: '',
  description: '',
  teacher: '',
  color: COLORS[0]
};

export default function Subjects() {

  const dispatch = useDispatch();
  const { notify } = useToast();

  const [params, setParams] = useSearchParams();

  const user = useSelector(state => state.auth.currentUser);

  const subjects = useSelector(selectSubjects);
  const tasks = useSelector(selectTasks);
  const notes = useSelector(selectNotes);

  // Variables
  const [search, setSearch] = useState('');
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
  const openEdit = (subject) => {

    setEditing(subject);

    setForm({
      name: subject.name,
      description: subject.description || '',
      teacher: subject.teacher || '',
      color: subject.color
    });

    setError('');
    setModalOpen(true);

  };

  // Ouvrir automatiquement le formulaire avec ?new=1
  useEffect(() => {

    if (params.get('new')) {

      openCreate();

      setParams({}, { replace: true });

    }

  }, [params, setParams]);

  // Ajouter ou modifier une matière
  const handleSubmit = (e) => {

    e.preventDefault();

    const name = form.name.trim();

    // Vérifier le nom
    if (name.length < 2) {

      setError('Le nom de la matière doit contenir au moins 2 caractères.');
      return;

    }

    // Vérifier si le nom existe déjà
    const alreadyExists = subjects.some(subject => {

      return subject.name.toLowerCase() === name.toLowerCase()
        && subject.id !== editing?.id;

    });

    if (alreadyExists) {

      setError('Une matière portant ce nom existe déjà.');
      return;

    }

    // Préparer les données
    const data = {
      ...form,
      name: name,
      description: form.description.trim(),
      teacher: form.teacher.trim()
    };

    // Modifier une matière
    if (editing) {

      dispatch(updateSubject({
        id: editing.id,
        ...data
      }));

      notify('Matière modifiée avec succès.');

    }

    // Ajouter une matière
    else {

      dispatch(addSubject({
        ...data,
        userId: user.id
      }));

      notify('Matière ajoutée avec succès.');

    }

    setModalOpen(false);

  };

  // Confirmer la suppression
  const confirmDelete = () => {

    dispatch(deleteSubject(toDelete.id));

    notify('Matière supprimée.');

    setToDelete(null);

  };

  // Rechercher une matière
  const filtered = subjects.filter(subject => {

    const text = (
      subject.name + ' ' +
      subject.description + ' ' +
      subject.teacher
    ).toLowerCase();

    return text.includes(search.trim().toLowerCase());

  });

  return (

    <div>

      {/* En-tête */}
      <div className="page-head">

        <div>
          <h2>Matières</h2>
          <p>Organisez vos cours par matière.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={openCreate}
        >
          <Icon name="plus" size={16} />
          Ajouter une matière
        </button>

      </div>

      {/* Recherche */}
      <div className="toolbar">

        <div className="search-box">

          <Icon name="search" size={18} />

          <input
            type="search"
            placeholder="Rechercher une matière…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

      </div>

      {/* Liste des matières */}

      {subjects.length === 0 ? (

        <EmptyState
          icon="book"
          title="Aucune matière"
          text="Commencez par ajouter vos matières (Mathématiques, Français…)."
          actionLabel="Ajouter une matière"
          onAction={openCreate}
        />

      ) : filtered.length === 0 ? (

        <EmptyState
          icon="search"
          title="Aucun résultat"
          text="Aucune matière ne correspond à votre recherche."
        />

      ) : (

        <div className="subjects-grid">

          {filtered.map(subject => (

            <article
              key={subject.id}
              className="subject-card"
              style={{ '--c': subject.color }}
            >

              <div className="subject-top">

                <span className="subject-dot">
                  <Icon name="book" size={20} />
                </span>

                <div className="card-actions">

                  <button
                    className="icon-btn"
                    onClick={() => openEdit(subject)}
                    aria-label="Modifier"
                  >
                    <Icon name="edit" size={17} />
                  </button>

                  <button
                    className="icon-btn danger"
                    onClick={() => setToDelete(subject)}
                    aria-label="Supprimer"
                  >
                    <Icon name="trash" size={17} />
                  </button>

                </div>

              </div>

              <h3>{subject.name}</h3>

              <p className="subject-desc">
                {subject.description || 'Aucune description.'}
              </p>

              {subject.teacher && (

                <p className="subject-teacher">
                  <Icon name="user2" size={14} />
                  {subject.teacher}
                </p>

              )}

              <div className="subject-foot">

                <span>
                  {tasks.filter(task => task.subjectId === subject.id).length} tâche(s)
                </span>

                <span>
                  {notes.filter(note => note.subjectId === subject.id).length} note(s)
                </span>

                <span>
                  Créée le {formatDate(subject.createdAt)}
                </span>

              </div>

            </article>

          ))}

        </div>

      )}

      {/* Modal d'ajout et de modification */}
      <Modal
        open={modalOpen}
        title={editing ? 'Modifier la matière' : 'Nouvelle matière'}
        onClose={() => setModalOpen(false)}
      >

        <form onSubmit={handleSubmit} noValidate>

          {error && (
            <div className="alert alert-error">
              {error}
            </div>
          )}

          {/* Nom */}
          <div className="field">

            <label htmlFor="s-name">
              Nom de la matière *
            </label>

            <input
              id="s-name"
              className="input"
              value={form.name}
              onChange={(e) => setForm({
                ...form,
                name: e.target.value
              })}
              placeholder="Ex : Mathématiques"
              autoFocus
            />

          </div>

          {/* Description */}
          <div className="field">

            <label htmlFor="s-desc">
              Description
            </label>

            <textarea
              id="s-desc"
              className="input"
              rows="3"
              value={form.description}
              onChange={(e) => setForm({
                ...form,
                description: e.target.value
              })}
              placeholder="Quelques mots sur cette matière…"
            />

          </div>

          {/* Enseignant */}
          <div className="field">

            <label htmlFor="s-teacher">
              Enseignant(e) (optionnel)
            </label>

            <input
              id="s-teacher"
              className="input"
              value={form.teacher}
              onChange={(e) => setForm({
                ...form,
                teacher: e.target.value
              })}
              placeholder="Nom de l'enseignant(e)"
            />

          </div>

          {/* Couleur */}
          <div className="field">

            <label>Couleur</label>

            <div className="swatches">

              {COLORS.map(color => (

                <button
                  type="button"
                  key={color}
                  className={`swatch ${form.color === color ? 'active' : ''}`}
                  style={{ background: color }}
                  onClick={() => setForm({
                    ...form,
                    color: color
                  })}
                  aria-label={`Couleur ${color}`}
                />

              ))}

            </div>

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
              {editing ? 'Enregistrer' : 'Ajouter'}
            </button>

          </div>

        </form>

      </Modal>

      {/* Confirmation de suppression */}
      <ConfirmDialog

        open={!!toDelete}

        message={
          toDelete
            ? `Supprimer la matière « ${toDelete.name} » ? Ses tâches et notes seront conservées mais détachées de cette matière.`
            : ''
        }

        onConfirm={confirmDelete}

        onCancel={() => setToDelete(null)}

      />

    </div>

  );

}
