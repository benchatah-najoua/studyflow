import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Icon from './Icon';
import { logoutUser } from '../features/auth/authSlice';
import { useToast } from '../context/ToastContext';

const LINKS = [
  { to: '/dashboard', label: 'Dashboard', icon: 'home' },
  { to: '/matieres', label: 'Matières', icon: 'book' },
  { to: '/taches', label: 'Tâches', icon: 'tasks' },
  { to: '/notes', label: 'Notes', icon: 'note' },
  { to: '/about', label: 'About', icon: 'info' },
];

export default function Sidebar({ open, onClose }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { notify } = useToast();

  const handleLogout = () => {
    dispatch(logoutUser());
    notify('Vous êtes déconnectée. À bientôt !');
    navigate('/login', { replace: true });
  };

  return (
    <>
      <div className={`sidebar-backdrop ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <span className="brand-mark"><Icon name="layers" size={22} /></span>
          <span className="brand-name">StudyFlow</span>
        </div>
        <nav className="nav">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon name={l.icon} size={19} />
              <span>{l.label}</span>
            </NavLink>
          ))}
        </nav>
        <button type="button" className="nav-link logout" onClick={handleLogout}>
          <Icon name="logout" size={19} />
          <span>Déconnexion</span>
        </button>
      </aside>
    </>
  );
}
