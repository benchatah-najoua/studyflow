export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export const todayStr = () => {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
};

export const formatDate = (value) => {
  if (!value) return '—';
  const d = new Date(value.length === 10 ? value + 'T00:00:00' : value);
  return d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const longToday = () => {
  const s = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return s.charAt(0).toUpperCase() + s.slice(1);
};

export const isOverdue = (task) => task.status !== 'completed' && !!task.dueDate && task.dueDate < todayStr();

export const PRIORITIES = { low: 'Basse', medium: 'Moyenne', high: 'Haute' };
export const STATUSES = { pending: 'À faire', in_progress: 'En cours', completed: 'Terminée' };
export const COLORS = ['#B79CE6', '#F29BC1', '#7FB8E6', '#7FD1B9', '#F5C26B', '#F59C8A', '#9AA5F0', '#514064'];

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const initials = (name = '') =>
  name.trim().split(/\s+/).slice(0, 2).map((p) => p[0]?.toUpperCase()).join('') || 'S';
