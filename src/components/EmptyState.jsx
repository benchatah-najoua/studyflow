
import React from 'react';
import Icon from './Icon';

function EmptyState({
  icon = 'layers',
  title,
  text,
  actionLabel,
  onAction
}) {
  return (
    <div className="empty-state">

      <div className="empty-icon">
        <Icon name={icon} size={30} />
      </div>

      <h3>{title}</h3>
      <p>{text}</p>

      {actionLabel && (
        <button
          type="button"
          className="btn btn-primary"
          onClick={onAction}
        >
          <Icon name="plus" size={16} />
          {actionLabel}
        </button>
      )}

    </div>
  );
}

export default EmptyState;