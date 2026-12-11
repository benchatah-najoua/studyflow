
import { createSlice } from '@reduxjs/toolkit';
import { KEYS, loadJSON } from '../../utils/storage';
import { uid } from '../../utils/helpers';
import { deleteSubject } from '../subjects/subjectsSlice';

const notesSlice = createSlice({
  name: 'notes',

  initialState: {
    items: loadJSON(KEYS.notes, [])
  },

  reducers: {
    addNote: (state, action) => {
      const now = new Date().toISOString();

      state.items.push({
        ...action.payload,
        id: uid(),
        createdAt: now,
        updatedAt: now
      });
    },

    updateNote: (state, action) => {
      const note = state.items.find(n => n.id === action.payload.id);

      if (note) {
        Object.assign(note, action.payload);
        note.updatedAt = new Date().toISOString();
      }
    },

    deleteNote: (state, action) => {
      state.items = state.items.filter(
        note => note.id !== action.payload
      );
    }
  },

  extraReducers: (builder) => {
    builder.addCase(deleteSubject, (state, action) => {
      state.items.forEach(note => {
        if (note.subjectId === action.payload) {
          note.subjectId = '';
        }
      });
    });
  }
});

export const {
  addNote,
  updateNote,
  deleteNote
} = notesSlice.actions;

export const selectNotes = (state) => {
  const userId = state.auth.currentUser?.id;

  return state.notes.items.filter(note => note.userId === userId);
};

export default notesSlice.reducer;
