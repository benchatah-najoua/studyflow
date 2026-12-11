
import React from 'react';
import Icon from './Icon';

function StatCard({ icon, label, value, tone = 'lavender' }) {

  return (
    <div className="stat-card">

      <div className={`stat-icon tone-${tone}`}>
        <Icon name={icon} size={22} />
      </div>

      <div>
        <p className="stat-label">
          {label}
        </p>

        <p className="stat-value">
          {value}
        </p>
      </div>

    </div>
  );
}

export default StatCard;
