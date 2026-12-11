
// Créer un ID unique
export const uid = () => {

  return Date.now().toString(36) +
    Math.random().toString(36).slice(2, 8);

};


// Retourner la date d'aujourd'hui
export const todayStr = () => {

  const date = new Date();

  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, '0');

  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;

};


// Formater une date
export const formatDate = (value) => {

  if (!value) {
    return '—';
  }

  let date = value;

  // Ajouter l'heure pour éviter les problèmes de date
  if (value.length === 10) {
    date = value + 'T00:00:00';
  }

  const result = new Date(date);

  return result.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

};


// Afficher la date complète d'aujourd'hui
export const longToday = () => {

  const date = new Date();

  const result = date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return result.charAt(0).toUpperCase() + result.slice(1);

};


// Vérifier si une tâche est en retard
export const isOverdue = (task) => {

  if (task.status === 'completed') {
    return false;
  }

  if (!task.dueDate) {
    return false;
  }

  return task.dueDate < todayStr();

};


// Les priorités
export const PRIORITIES = {
  low: 'Basse',
  medium: 'Moyenne',
  high: 'Haute'
};


// Les statuts
export const STATUSES = {
  pending: 'À faire',
  in_progress: 'En cours',
  completed: 'Terminée'
};


// Les couleurs disponibles
export const COLORS = [
  '#B79CE6',
  '#F29BC1',
  '#7FB8E6',
  '#7FD1B9',
  '#F5C26B',
  '#F59C8A',
  '#9AA5F0',
  '#514064'
];


// Vérifier le format d'un email
export const isEmail = (email) => {

  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return pattern.test(email);

};


// Récupérer les initiales du nom
export const initials = (name = '') => {

  const words = name.trim().split(/\s+/);

  const result = words
    .slice(0, 2)
    .map(word => word[0]?.toUpperCase())
    .join('');

  return result || 'S';

};
