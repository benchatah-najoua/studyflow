import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import subjectsReducer from '../features/subjects/subjectsSlice';
import tasksReducer from '../features/tasks/tasksSlice';
import notesReducer from '../features/notes/notesSlice';
import { KEYS, saveJSON, removeKey } from '../utils/storage';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    subjects: subjectsReducer,
    tasks: tasksReducer,
    notes: notesReducer,
  },
});

// Persistance : à chaque changement du state, on met à jour le LocalStorage
let prev = {};
store.subscribe(() => {
  const s = store.getState();

  if (s.auth.users !== prev.users) saveJSON(KEYS.users, s.auth.users);
  if (s.subjects.items !== prev.subjects) saveJSON(KEYS.subjects, s.subjects.items);
  if (s.tasks.items !== prev.tasks) saveJSON(KEYS.tasks, s.tasks.items);
  if (s.notes.items !== prev.notes) saveJSON(KEYS.notes, s.notes.items);

  if (s.auth.currentUser !== prev.currentUser || s.auth.remember !== prev.remember) {
    removeKey(KEYS.session);
    removeKey(KEYS.session, window.sessionStorage);
    if (s.auth.currentUser) {
      saveJSON(KEYS.session, s.auth.currentUser, s.auth.remember ? window.localStorage : window.sessionStorage);
    }
  }

  prev = {
    users: s.auth.users,
    subjects: s.subjects.items,
    tasks: s.tasks.items,
    notes: s.notes.items,
    currentUser: s.auth.currentUser,
    remember: s.auth.remember,
  };
});
