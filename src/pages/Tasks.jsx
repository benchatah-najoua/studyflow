
import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import Icon from '../components/Icon';
import Modal from '../components/Modal';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';

import { PriorityBadge, StatusBadge, SubjectChip } from '../components/Badges';
import { useToast } from '../context/ToastContext';

import {
  addTask,
  updateTask,
  deleteTask,
  toggleTaskCompleted,
  selectTasks
} from '../features/tasks/tasksSlice';

import { selectSubjects } from '../features/subjects/subjectsSlice';

import {
  PRIORITIES,
  STATUSES,
  formatDate,
  isOverdue
} from '../utils/helpers';

import '../styles/tasks.css';

const EMPTY = {
  title: '',
  description: '',
  subjectId: '',
  dueDate: '',
  priority: 'medium',
  status: 'pending'
};

export default function Tasks() {

  const dispatch = useDispatch();
  const { notify } = useToast();

  const [params, setParams] = useSearchParams();

  const user = useSelector(state => state.auth.currentUser);
  const tasks = useSelector(selectTasks);
  const subjects = useSelector(selectSubjects);

  // Variables
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sort, setSort] = useState('asc');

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
  const openEdit = (task) => {

    setEditing(task);

    setForm({
      title: task.title,
      description: task.description || '',
      subjectId: task.subjectId || '',
      dueDate: task.dueDate || '',
      priority: task.priority,
      status: task.status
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

  // Ajouter ou modifier une tâche
  const handleSubmit = (e) => {

    e.preventDefault();

    const title = form.title.trim();

    // Vérifier le titre
    if (title.length < 2) {

      setError('Le titre doit contenir au moins 2 caractères.');
      return;

    }

    // Vérifier la date
    if (!form.dueDate) {

      setError("Veuillez choisir une date d'échéance.");
      return;

    }

    // Préparer les données
    const data = {
      ...form,
      title: title,
      description: form.description.trim()
    };

    // Modifier une tâche
    if (editing) {

      dispatch(updateTask({
        id: editing.id,
        ...data
      }));

      notify('Tâche modifiée avec succès.');

    }

    // Ajouter une tâche
    else {

      dispatch(addTask({
        ...data,
        userId: user.id
      }));

      notify('Tâche ajoutée avec succès.');

    }

    setModalOpen(false);

  };

  // Confirmer la suppression
  const confirmDelete = () => {

    dispatch(deleteTask(toDelete.id));

    notify('Tâche supprimée.');

    setToDelete(null);

  };

  // Trouver la matière d'une tâche
  const subjectOf = (id) => {

    return subjects.find(subject => subject.id === id);

  };

  // Rechercher, filtrer et trier les tâches
  const visible = tasks.filter(task => {

    const text = (
      task.title + ' ' + task.description
    ).toLowerCase();

    const searchOK = text.includes(search.trim().toLowerCase());

    const statusOK =
      statusFilter === 'all' || task.status === statusFilter;

    const priorityOK =
      priorityFilter === 'all' || task.priority === priorityFilter;

    return searchOK && statusOK && priorityOK;

  });

  // Trier par date d'échéance
  visible.sort((a, b) => {

    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;

    if (sort === 'asc') {
      return a.dueDate.localeCompare(b.dueDate);
    }

    return b.dueDate.localeCompare(a.dueDate);

  });

  return (

    <div>

      {/* En-tête */}
      <div className="page-head">

        <div>
          <h2>Tâches</h2>
          <p>Suivez vos devoirs et vos échéances.</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={openCreate}
        >
          <Icon name="plus" size={16} />
          Ajouter une tâche
        </button>

      </div>

      {/* Recherche et filtres */}
      <div className="toolbar">

        <div className="search-box">

          <Icon name="search" size={18} />

          <input
            type="search"
            placeholder="Rechercher une tâche…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

        </div>

        {/* Filtrer par statut */}
        <select
          className="input select"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filtrer par statut"
        >

          <option value="all">Tous les statuts</option>

          {Object.entries(STATUSES).map(([key, value]) => (

            <option key={key} value={key}>
              {value}
            </option>

          ))}

        </select>

        {/* Filtrer par priorité */}
        <select
          className="input select"
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          aria-label="Filtrer par priorité"
        >

          <option value="all">Toutes les priorités</option>

          {Object.entries(PRIORITIES).map(([key, value]) => (

            <option key={key} value={key}>
              {value}
            </option>

          ))}

        </select>

        {/* Trier par date */}
        <select
          className="input select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Trier par date"
        >

          <option value="asc">
            Échéance : proche → lointaine
          </option>

          <option value="desc">
            Échéance : lointaine → proche
          </option>

        </select>

      </div>

      {/* Liste des tâches */}

      {tasks.length === 0 ? (

        <EmptyState
          icon="tasks"
          title="Aucune tâche"
          text="Ajoutez vos devoirs et révisions pour ne rien oublier."
          actionLabel="Ajouter une tâche"
          onAction={openCreate}
        />

      ) : visible.length === 0 ? (

        <EmptyState
          icon="search"
          title="Aucun résultat"
          text="Aucune tâche ne correspond à vos filtres."
        />

      ) : (

        <ul className="task-list">

          {visible.map(task => {

            const late = isOverdue(task);

            return (

              <li
                key={task.id}
                className={`task-item ${late ? 'overdue' : ''} ${task.status === 'completed' ? 'is-done' : ''}`}
              >

                {/* Terminer ou remettre en attente */}
                <button
                  className={`check ${task.status === 'completed' ? 'checked' : ''}`}
                  onClick={() => {

                    dispatch(toggleTaskCompleted(task.id));

                    if (task.status === 'completed') {
                      notify('Tâche remise en attente.');
                    } else {
                      notify('Bravo, tâche terminée ! 🎉');
                    }

                  }}
                  aria-label={
                    task.status === 'completed'
                      ? 'Marquer comme à faire'
                      : 'Marquer comme terminée'
                  }
                >

                  {task.status === 'completed' && (
                    <Icon name="check" size={15} />
                  )}

                </button>

                {/* Informations de la tâche */}
                <div className="task-main">

                  <strong className="task-title">
                    {task.title}
                  </strong>

                  {task.description && (

                    <p className="task-desc">
                      {task.description}
                    </p>

                  )}

                  <div className="meta-line">

                    <SubjectChip subject={subjectOf(task.subjectId)} />

                    <span className={`due ${late ? 'text-danger' : ''}`}>

                      <Icon name="calendar" size={13} />

                      {formatDate(task.dueDate)}

                    </span>

                    {late && (

                      <span className="badge badge-overdue">
                        <Icon name="alert" size={12} />
                        En retard
                      </span>

                    )}

                  </div>

                </div>

                {/* Priorité, statut et actions */}
                <div className="task-side">

                  <PriorityBadge value={task.priority} />

                  <StatusBadge value={task.status} />

                  <div className="card-actions">

                    <button
                      className="icon-btn"
                      onClick={() => openEdit(task)}
                      aria-label="Modifier"
                    >
                      <Icon name="edit" size={17} />
                    </button>

                    <button
                      className="icon-btn danger"
                      onClick={() => setToDelete(task)}
                      aria-label="Supprimer"
                    >
                      <Icon name="trash" size={17} />
                    </button>

                  </div>

                </div>

              </li>

            );

          })}

        </ul>

      )}

      {/* Modal d'ajout et de modification */}
      <Modal
        open={modalOpen}
        title={editing ? 'Modifier la tâche' : 'Nouvelle tâche'}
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

            <label htmlFor="t-title">
              Titre *
            </label>

            <input
              id="t-title"
              className="input"
              value={form.title}
              onChange={(e) => setForm({
                ...form,
                title: e.target.value
              })}
              placeholder="Ex : Exercices de maths"
              autoFocus
            />

          </div>

          {/* Description */}
          <div className="field">

            <label htmlFor="t-desc">
              Description
            </label>

            <textarea
              id="t-desc"
              className="input"
              rows="3"
              value={form.description}
              onChange={(e) => setForm({
                ...form,
                description: e.target.value
              })}
            />

          </div>

          <div className="form-grid">

            {/* Matière */}
            <div className="field">

              <label htmlFor="t-subject">
                Matière
              </label>

              <select
                id="t-subject"
                className="input"
                value={form.subjectId}
                onChange={(e) => setForm({
                  ...form,
                  subjectId: e.target.value
                })}
              >

                <option value="">
                  Aucune matière
                </option>

                {subjects.map(subject => (

                  <option key={subject.id} value={subject.id}>
                    {subject.name}
                  </option>

                ))}

              </select>

              {subjects.length === 0 && (

                <small className="hint">
                  Pas encore de matière.{' '}
                  <Link to="/matieres?new=1">
                    En créer une
                  </Link>
                </small>

              )}

            </div>

            {/* Date */}
            <div className="field">

              <label htmlFor="t-due">
                Date d'échéance *
              </label>

              <input
                id="t-due"
                type="date"
                className="input"
                value={form.dueDate}
                onChange={(e) => setForm({
                  ...form,
                  dueDate: e.target.value
                })}
              />

            </div>

            {/* Priorité */}
            <div className="field">

              <label htmlFor="t-priority">
                Priorité
              </label>

              <select
                id="t-priority"
                className="input"
                value={form.priority}
                onChange={(e) => setForm({
                  ...form,
                  priority: e.target.value
                })}
              >

                {Object.entries(PRIORITIES).map(([key, value]) => (

                  <option key={key} value={key}>
                    {value}
                  </option>

                ))}

              </select>

            </div>

            {/* Statut */}
            <div className="field">

              <label htmlFor="t-status">
                Statut
              </label>

              <select
                id="t-status"
                className="input"
                value={form.status}
                onChange={(e) => setForm({
                  ...form,
                  status: e.target.value
                })}
              >

                {Object.entries(STATUSES).map(([key, value]) => (

                  <option key={key} value={key}>
                    {value}
                  </option>

                ))}

              </select>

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
            ? `Supprimer la tâche « ${toDelete.title} » ? Cette action est définitive.`
            : ''
        }

        onConfirm={confirmDelete}

        onCancel={() => setToDelete(null)}

      />

    </div>

  );

}
