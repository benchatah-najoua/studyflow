import { createSlice, createSelector } from '@reduxjs/toolkit';
import { KEYS, loadJSON } from '../../utils/storage';
import { uid } from '../../utils/helpers';

const subjectsSlice = createSlice({
  name: 'subjects',
  initialState: { items: loadJSON(KEYS.subjects, []) },
  reducers: {
    addSubject: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(data, userId) {
        return { payload: { ...data, id: uid(), userId, createdAt: new Date().toISOString() } };
      },
    },
    updateSubject(state, action) {
      const i = state.items.findIndex((s) => s.id === action.payload.id);
      if (i !== -1) state.items[i] = { ...state.items[i], ...action.payload };
    },
    deleteSubject(state, action) {
      state.items = state.items.filter((s) => s.id !== action.payload);
    },
  },
});

export const { addSubject, updateSubject, deleteSubject } = subjectsSlice.actions;

export const selectSubjects = createSelector(
  [(state) => state.subjects.items, (state) => state.auth.currentUser?.id],
  (items, userId) => items.filter((s) => s.userId === userId)
);

export default subjectsSlice.reducer;
