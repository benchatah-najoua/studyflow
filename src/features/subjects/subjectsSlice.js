
import { createSlice } from '@reduxjs/toolkit';
import { KEYS, loadJSON } from '../../utils/storage';
import { uid } from '../../utils/helpers';

const subjectsSlice = createSlice({
  name: 'subjects',

  initialState: {
    items: loadJSON(KEYS.subjects, [])
  },

  reducers: {
    addSubject: (state, action) => {
      state.items.push({
        ...action.payload,
        id: uid(),
        createdAt: new Date().toISOString()
      });
    },

    updateSubject: (state, action) => {
      const subject = state.items.find(s => s.id === action.payload.id);

      if (subject) {
        Object.assign(subject, action.payload);
      }
    },

    deleteSubject: (state, action) => {
      state.items = state.items.filter(s => s.id !== action.payload);
    }
  }
});

export const {
  addSubject,
  updateSubject,
  deleteSubject
} = subjectsSlice.actions;

export const selectSubjects = (state) => {
  const userId = state.auth.currentUser?.id;

  return state.subjects.items.filter(s => s.userId === userId);
};

export default subjectsSlice.reducer;
