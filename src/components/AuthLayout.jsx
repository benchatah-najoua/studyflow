
import React from 'react';
import Icon from './Icon';

function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="auth-page">

      <section className="auth-brand">
        <div className="brand brand-light">
          <span className="brand-mark">
            <Icon name="layers" size={24} />
          </span>
          <span className="brand-name">StudyFlow</span>
        </div>

        <h2>
          Organisez vos études, gérez vos tâches et gardez vos notes au même endroit.
        </h2>

        <ul>
          <li><Icon name="book" size={18} /> Vos matières, bien rangées</li>
          <li><Icon name="tasks" size={18} /> Des tâches et des échéances claires</li>
          <li><Icon name="note" size={18} /> Des notes toujours à portée de main</li>
        </ul>
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <h1>{title}</h1>
          <p className="auth-subtitle">{subtitle}</p>

          {children}

          <div className="auth-footer">
            {footer}
          </div>
        </div>
      </section>
    </div>
  );
}

export default AuthLayout;
