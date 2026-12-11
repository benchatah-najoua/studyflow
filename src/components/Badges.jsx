
import React from 'react';
import { PRIORITIES, STATUSES } from '../utils/helpers';

export function PriorityBadge({ value }) {
  return (
    <span className={`badge badge-priority-${value}`}>
      {PRIORITIES[value]}
    </span>
  );
}

export function StatusBadge({ value }) {
  return (
    <span className={`badge badge-status-${value}`}>
      {STATUSES[value]}
    </span>
  );
}

export function SubjectChip({ subject }) {
  if (subject) {
    return (
      <span className="subject-chip">
        <i style={{ background: subject.color }}></i>
        {subject.name}
      </span>
    );
  }

  return (
    <span className="subject-chip muted">
      <i style={{ background: '#cfc7d8' }}></i>
      Sans matière
    </span>
  );
}
