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
  const user = useSelector((s) => s.auth.currentUser);
  const subjects = useSelector(selectSubjects);
  const tasks = useSelector(selectTasks);
  const notes = useSelector(selectNotes);

  const completed = tasks.filter((t) => t.status === 'completed').length;
  const pending = tasks.length - completed;
  const overdue = tasks.filter(isOverdue).length;
  const percent = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  const byDate = (a, b) => new Date(b.createdAt) - new Date(a.createdAt);
  const recentTasks = [...tasks].sort(byDate).slice(0, 5);
  const recentNotes = [...notes].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 4);
  const subjectOf = (id) => subjects.find((s) => s.id === id);

  // Progression par matière
  const perSubject = subjects.map((s) => {
    const list = tasks.filter((t) => t.subjectId === s.id);
    const done = list.filter((t) => t.status === 'completed').length;
    return { ...s, total: list.length, pct: list.length ? Math.round((done / list.length) * 100) : 0 };
  }).filter((s) => s.total > 0);

  const firstName = user.name.split(' ')[0];

  return (
    <div className="dashboard">
      <section className="welcome">
        <div>
          <p className="welcome-date"><Icon name="calendar" size={16} /> {longToday()}</p>
          <h2>Bonjour, {firstName} ✨</h2>
          <p>
            {pending > 0
              ? `Il vous reste ${pending} tâche${pending > 1 ? 's' : ''} à accomplir${overdue ? ` dont ${overdue} en retard` : ''}.`
              : 'Tout est à jour. Profitez-en pour réviser vos notes !'}
          </p>
        </div>
        <div className="quick-actions">
          <button className="btn btn-light" onClick={() => navigate('/matieres?new=1')}><Icon name="plus" size={16} /> Matière</button>
          <button className="btn btn-light" onClick={() => navigate('/taches?new=1')}><Icon name="plus" size={16} /> Tâche</button>
          <button className="btn btn-light" onClick={() => navigate('/notes?new=1')}><Icon name="plus" size={16} /> Note</button>
        </div>
      </section>

      <section className="stats-grid">
        <StatCard icon="book" label="Total matières" value={subjects.length} tone="lavender" />
        <StatCard icon="tasks" label="Total tâches" value={tasks.length} tone="pink" />
        <StatCard icon="check" label="Tâches terminées" value={completed} tone="green" />
        <StatCard icon="clock" label="Tâches en attente" value={pending} tone="amber" />
      </section>

      <div className="dash-grid">
        <section className="card">
          <div className="card-head">
            <h3>Tâches récentes</h3>
            <Link to="/taches" className="link-small">Voir tout</Link>
          </div>
          {recentTasks.length === 0 ? (
            <EmptyState icon="tasks" title="Aucune tâche" text="Ajoutez votre première tâche pour commencer." actionLabel="Ajouter une tâche" onAction={() => navigate('/taches?new=1')} />
          ) : (
            <ul className="recent-list">
              {recentTasks.map((t) => (
                <li key={t.id} className={isOverdue(t) ? 'overdue' : ''}>
                  <div className="recent-main">
                    <strong className={t.status === 'completed' ? 'done' : ''}>{t.title}</strong>
                    <div className="meta-line">
                      <SubjectChip subject={subjectOf(t.subjectId)} />
                      <span className="due"><Icon name="calendar" size={13} /> {formatDate(t.dueDate)}</span>
                    </div>
                  </div>
                  <div className="recent-badges">
                    <PriorityBadge value={t.priority} />
                    <StatusBadge value={t.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card progress-card">
          <div className="card-head"><h3>Progression</h3></div>
          <div className="progress-top">
            <div className="ring" style={{ background: `conic-gradient(var(--purple) ${percent * 3.6}deg, var(--lavender-soft) 0deg)` }}>
              <div className="ring-inner"><strong>{percent}%</strong><small>complété</small></div>
            </div>
            <ul className="progress-legend">
              <li><span className="dot dot-green" /> {completed} terminée{completed > 1 ? 's' : ''}</li>
              <li><span className="dot dot-amber" /> {pending} en attente</li>
              <li><span className="dot dot-red" /> {overdue} en retard</li>
            </ul>
          </div>
          <div className="progress-bars">
            {perSubject.length === 0 ? (
              <p className="muted-text">La progression par matière apparaîtra ici.</p>
            ) : (
              perSubject.slice(0, 5).map((s) => (
                <div key={s.id} className="bar-row">
                  <div className="bar-label"><span>{s.name}</span><span>{s.pct}%</span></div>
                  <div className="bar"><div className="bar-fill" style={{ width: `${s.pct}%`, background: s.color }} /></div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      <section className="card">
        <div className="card-head">
          <h3>Notes récentes</h3>
          <Link to="/notes" className="link-small">Voir tout</Link>
        </div>
        {recentNotes.length === 0 ? (
          <EmptyState icon="note" title="Aucune note" text="Créez une note pour garder vos idées et vos cours." actionLabel="Créer une note" onAction={() => navigate('/notes?new=1')} />
        ) : (
          <div className="mini-notes">
            {recentNotes.map((n) => (
              <Link to="/notes" key={n.id} className="mini-note">
                <strong>{n.title}</strong>
                <p>{n.content.slice(0, 90)}{n.content.length > 90 ? '…' : ''}</p>
                <div className="meta-line">
                  <SubjectChip subject={subjectOf(n.subjectId)} />
                  <small>{formatDate(n.updatedAt)}</small>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
