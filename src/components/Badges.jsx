import React from 'react';
import { PRIORITIES, STATUSES } from '../utils/helpers';

export const PriorityBadge = ({ value }) => (
  <span className={`badge badge-priority-${value}`}>{PRIORITIES[value]}</span>
);

export const StatusBadge = ({ value }) => (
  <span className={`badge badge-status-${value}`}>{STATUSES[value]}</span>
);

export const SubjectChip = ({ subject }) =>
  subject ? (
    <span className="subject-chip">
      <i style={{ background: subject.color }} />
      {subject.name}
    </span>
  ) : (
    <span className="subject-chip muted"><i style={{ background: '#cfc7d8' }} />Sans matière</span>
  );
