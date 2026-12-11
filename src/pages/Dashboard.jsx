
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import Icon from '../components/Icon';
import StatCard from '../components/StatCard';
import EmptyState from '../components/EmptyState';
import { PriorityBadge, StatusBadge, SubjectChip } from '../components/Badges';

import { selectSubjects } from '../features/subjects/subjectsSlice';
import { selectTasks } from '../features/tasks/tasksSlice';
import { selectNotes } from '../features/notes/notesSlice';

import { formatDate, isOverdue, longToday } from '../utils/helpers';
import '../styles/dashboard.css';

export default function Dashboard() {

  const navigate = useNavigate();

  // Récupérer les données
  const user = useSelector(state => state.auth.currentUser);
  const subjects = useSelector(selectSubjects);
  const tasks = useSelector(selectTasks);
  const notes = useSelector(selectNotes);

  // Calculer les statistiques
  const completed = tasks.filter(t => t.status === 'completed').length;
  const pending = tasks.length - completed;
  const overdue = tasks.filter(t => isOverdue(t)).length;

  const percent = tasks.length > 0
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  // Récupérer les tâches récentes
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  // Récupérer les notes récentes
  const recentNotes = [...notes]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 4);

  // Trouver une matière
  const subjectOf = (id) => {
    return subjects.find(s => s.id === id);
  };

  // Calculer la progression par matière
  const perSubject = [];

  subjects.forEach(subject => {

    const subjectTasks = tasks.filter(t => t.subjectId === subject.id);

    const done = subjectTasks.filter(
      t => t.status === 'completed'
    ).length;

    if (subjectTasks.length > 0) {
      perSubject.push({
        ...subject,
        total: subjectTasks.length,
        pct: Math.round((done / subjectTasks.length) * 100)
      });
    }

  });

  // Récupérer le prénom
  const firstName = user.name.split(' ')[0];

  return (
    <div className="dashboard">

      {/* Welcome */}
      <section className="welcome">

        <div>
          <p className="welcome-date">
            <Icon name="calendar" size={16} />
            {longToday()}
          </p>

          <h2>Bonjour, {firstName} ✨</h2>

          <p>
            {pending > 0
              ? `Il vous reste ${pending} tâche${pending > 1 ? 's' : ''} à accomplir${overdue > 0 ? ` dont ${overdue} en retard` : ''}.`
              : 'Tout est à jour. Profitez-en pour réviser vos notes !'}
          </p>
        </div>

        <div className="quick-actions">

          <button
            className="btn btn-light"
            onClick={() => navigate('/matieres?new=1')}
          >
            <Icon name="plus" size={16} /> Matière
          </button>

          <button
            className="btn btn-light"
            onClick={() => navigate('/taches?new=1')}
          >
            <Icon name="plus" size={16} /> Tâche
          </button>

          <button
            className="btn btn-light"
            onClick={() => navigate('/notes?new=1')}
          >
            <Icon name="plus" size={16} /> Note
          </button>

        </div>
      </section>

      {/* Statistiques */}
      <section className="stats-grid">

        <StatCard icon="book" label="Total matières" value={subjects.length} tone="lavender" />

        <StatCard icon="tasks" label="Total tâches" value={tasks.length} tone="pink" />

        <StatCard icon="check" label="Tâches terminées" value={completed} tone="green" />

        <StatCard icon="clock" label="Tâches en attente" value={pending} tone="amber" />

      </section>

      <div className="dash-grid">

        {/* Tâches récentes */}
        <section className="card">

          <div className="card-head">
            <h3>Tâches récentes</h3>
            <Link to="/taches" className="link-small">Voir tout</Link>
          </div>

          {recentTasks.length === 0 ? (

            <EmptyState
              icon="tasks"
              title="Aucune tâche"
              text="Ajoutez votre première tâche pour commencer."
              actionLabel="Ajouter une tâche"
              onAction={() => navigate('/taches?new=1')}
            />

          ) : (

            <ul className="recent-list">

              {recentTasks.map(task => (

                <li
                  key={task.id}
                  className={isOverdue(task) ? 'overdue' : ''}
                >

                  <div className="recent-main">

                    <strong className={task.status === 'completed' ? 'done' : ''}>
                      {task.title}
                    </strong>

                    <div className="meta-line">

                      <SubjectChip subject={subjectOf(task.subjectId)} />

                      <span className="due">
                        <Icon name="calendar" size={13} />
                        {formatDate(task.dueDate)}
                      </span>

                    </div>

                  </div>

                  <div className="recent-badges">
                    <PriorityBadge value={task.priority} />
                    <StatusBadge value={task.status} />
                  </div>

                </li>

              ))}

            </ul>

          )}

        </section>

        {/* Progression */}
        <section className="card progress-card">

          <div className="card-head">
            <h3>Progression</h3>
          </div>

          <div className="progress-top">

            <div
              className="ring"
              style={{
                background: `conic-gradient(var(--purple) ${percent * 3.6}deg, var(--lavender-soft) 0deg)`
              }}
            >
              <div className="ring-inner">
                <strong>{percent}%</strong>
                <small>complété</small>
              </div>
            </div>

            <ul className="progress-legend">

              <li>
                <span className="dot dot-green" />
                {completed} terminée{completed > 1 ? 's' : ''}
              </li>

              <li>
                <span className="dot dot-amber" />
                {pending} en attente
              </li>

              <li>
                <span className="dot dot-red" />
                {overdue} en retard
              </li>

            </ul>

          </div>

          <div className="progress-bars">

            {perSubject.length === 0 ? (

              <p className="muted-text">
                La progression par matière apparaîtra ici.
              </p>

            ) : (

              perSubject.slice(0, 5).map(subject => (

                <div key={subject.id} className="bar-row">

                  <div className="bar-label">
                    <span>{subject.name}</span>
                    <span>{subject.pct}%</span>
                  </div>

                  <div className="bar">
                    <div
                      className="bar-fill"
                      style={{
                        width: `${subject.pct}%`,
                        background: subject.color
                      }}
                    />
                  </div>

                </div>

              ))

            )}

          </div>

        </section>

      </div>

      {/* Notes récentes */}
      <section className="card">

        <div className="card-head">
          <h3>Notes récentes</h3>
          <Link to="/notes" className="link-small">Voir tout</Link>
        </div>

        {recentNotes.length === 0 ? (

          <EmptyState
            icon="note"
            title="Aucune note"
            text="Créez une note pour garder vos idées et vos cours."
            actionLabel="Créer une note"
            onAction={() => navigate('/notes?new=1')}
          />

        ) : (

          <div className="mini-notes">

            {recentNotes.map(note => (

              <Link to="/notes" key={note.id} className="mini-note">

                <strong>{note.title}</strong>

                <p>
                  {note.content.slice(0, 90)}
                  {note.content.length > 90 ? '…' : ''}
                </p>

                <div className="meta-line">

                  <SubjectChip subject={subjectOf(note.subjectId)} />

                  <small>{formatDate(note.updatedAt)}</small>

                </div>

              </Link>

            ))}

          </div>

        )}

      </section>

    </div>
  );
}
