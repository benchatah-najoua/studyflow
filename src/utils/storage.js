
// Les clés utilisées dans LocalStorage
export const KEYS = {

  users: 'studyflow_users',
  session: 'studyflow_session',
  subjects: 'studyflow_subjects',
  tasks: 'studyflow_tasks',
  notes: 'studyflow_notes'

};


// Lire les données depuis LocalStorage
export const loadJSON = (key, fallback, storage = window.localStorage) => {

  try {

    const data = storage.getItem(key);

    if (data) {
      return JSON.parse(data);
    }

    return fallback;

  } catch (error) {

    return fallback;

  }

};


// Enregistrer les données dans LocalStorage
export const saveJSON = (key, value, storage = window.localStorage) => {

  try {

    const data = JSON.stringify(value);

    storage.setItem(key, data);

  } catch (error) {

    console.error('Erreur de sauvegarde LocalStorage', error);

  }

};


// Supprimer une donnée de LocalStorage
export const removeKey = (key, storage = window.localStorage) => {

  try {

    storage.removeItem(key);

  } catch (error) {

    // Ignorer les erreurs
  }

};
