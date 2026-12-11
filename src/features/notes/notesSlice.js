import { createSlice, createSelector } from '@reduxjs/toolkit';
import { KEYS, loadJSON } from '../../utils/storage';
import { uid } from '../../utils/helpers';
import { deleteSubject } from '../subjects/subjectsSlice';

const notesSlice = createSlice({
  name: 'notes',
  initialState: { items: loadJSON(KEYS.notes, []) },
  reducers: {
    addNote: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(data, userId) {
        const now = new Date().toISOString();
        return { payload: { ...data, id: uid(), userId, createdAt: now, updatedAt: now } };
      },
    },
    updateNote(state, action) {
      const i = state.items.findIndex((n) => n.id === action.payload.id);
      if (i !== -1) {
        state.items[i] = { ...state.items[i], ...action.payload, updatedAt: new Date().toISOString() };
      }
    },
    deleteNote(state, action) {
      state.items = state.items.filter((n) => n.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(deleteSubject, (state, action) => {
      state.items.forEach((n) => {
        if (n.subjectId === action.payload) n.subjectId = '';
      });
    });
  },
});

export const { addNote, updateNote, deleteNote } = notesSlice.actions;

export const selectNotes = createSelector(
  [(state) => state.notes.items, (state) => state.auth.currentUser?.id],
  (items, userId) => items.filter((n) => n.userId === userId)
);

export default notesSlice.reducer;
