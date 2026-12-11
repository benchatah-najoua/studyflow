
import { configureStore } from '@reduxjs/toolkit';

import authReducer from '../features/auth/authSlice';
import subjectsReducer from '../features/subjects/subjectsSlice';
import tasksReducer from '../features/tasks/tasksSlice';
import notesReducer from '../features/notes/notesSlice';

import { KEYS, saveJSON, removeKey } from '../utils/storage';

// Create Redux Store
export const store = configureStore({
  reducer: {
    auth: authReducer,
    subjects: subjectsReducer,
    tasks: tasksReducer,
    notes: notesReducer,
  },
});

// Save data in LocalStorage
let previousState = store.getState();

store.subscribe(() => {

  const state = store.getState();

  // Save users
  if (state.auth.users !== previousState.auth.users) {
    saveJSON(KEYS.users, state.auth.users);
  }

  // Save subjects
  if (state.subjects.items !== previousState.subjects.items) {
    saveJSON(KEYS.subjects, state.subjects.items);
  }

  // Save tasks
  if (state.tasks.items !== previousState.tasks.items) {
    saveJSON(KEYS.tasks, state.tasks.items);
  }

  // Save notes
  if (state.notes.items !== previousState.notes.items) {
    saveJSON(KEYS.notes, state.notes.items);
  }

  // Save current user session
  if (
    state.auth.currentUser !== previousState.auth.currentUser ||
    state.auth.remember !== previousState.auth.remember
  ) {

    removeKey(KEYS.session);
    removeKey(KEYS.session, window.sessionStorage);

    if (state.auth.currentUser) {

      let storage = window.sessionStorage;

      if (state.auth.remember) {
        storage = window.localStorage;
      }

      saveJSON(KEYS.session, state.auth.currentUser, storage);
    }
  }

  // Update previous state
  previousState = state;

});
