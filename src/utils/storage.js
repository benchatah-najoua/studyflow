// Petites fonctions utilitaires pour lire / écrire dans le LocalStorage
export const KEYS = {
  users: 'studyflow_users',
  session: 'studyflow_session',
  subjects: 'studyflow_subjects',
  tasks: 'studyflow_tasks',
  notes: 'studyflow_notes',
};

export const loadJSON = (key, fallback, storage = window.localStorage) => {
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
};

export const saveJSON = (key, value, storage = window.localStorage) => {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Erreur de sauvegarde LocalStorage', e);
  }
};

export const removeKey = (key, storage = window.localStorage) => {
  try { storage.removeItem(key); } catch (e) { /* ignore */ }
};
