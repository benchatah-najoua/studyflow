
import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Icon from './Icon';

import { selectTasks } from '../features/tasks/tasksSlice';
import { initials, isOverdue, todayStr, formatDate } from '../utils/helpers';

const TITLES = {
  '/dashboard': 'Dashboard',
  '/matieres': 'Mes matières',
  '/taches': 'Mes tâches',
  '/notes': 'Mes notes',
  '/about': 'À propos & manuel',
};

function Navbar({ onMenu }) {
  const location = useLocation();

  const user = useSelector((state) => state.auth.currentUser);
  const tasks = useSelector(selectTasks);

  const [open, setOpen] = useState(false);

  const today = todayStr();

  const alerts = tasks.filter((task) => {
    return isOverdue(task) ||
      (task.status !== 'completed' && task.dueDate === today);
  });

  return (
    <header className="navbar">

      <div className="navbar-left">

        <button
          type="button"
          className="icon-btn menu-btn"
          onClick={onMenu}
          aria-label="Ouvrir le menu"
        >
          <Icon name="menu" />
        </button>

        <h1 className="page-title">
          {TITLES[location.pathname] || 'StudyFlow'}
        </h1>

      </div>

      <div className="navbar-right">

        <div className="bell-wrap">

          <button
            type="button"
            className="icon-btn bell"
            onClick={() => setOpen(!open)}
            aria-label="Notifications"
          >
            <Icon name="bell" />

            {alerts.length > 0 && (
              <span className="bell-count">
                {alerts.length}
              </span>
            )}
          </button>

          {open && (
            <div className="popover">

              <p className="popover-title">Rappels</p>

              {alerts.length === 0 ? (
                <p className="popover-empty">
                  Aucune tâche urgente 🎉
                </p>
              ) : (

                alerts.slice(0, 5).map((task) => (
                  <Link
                    key={task.id}
                    to="/taches"
                    className="popover-item"
                    onClick={() => setOpen(false)}
                  >
                    <strong>{task.title}</strong>

                    <small className={isOverdue(task) ? 'text-danger' : ''}>
                      {isOverdue(task)
                        ? 'En retard · '
                        : "Pour aujourd'hui · "}
                      {formatDate(task.dueDate)}
                    </small>

                  </Link>
                ))

              )}

            </div>
          )}

        </div>

        <div className="profile">

          <span className="avatar">
            {initials(user?.name)}
          </span>

          <div className="profile-text">
            <strong>{user?.name}</strong>
            <small>Étudiante</small>
          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;
