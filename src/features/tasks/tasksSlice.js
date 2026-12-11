import { createSlice, createSelector } from '@reduxjs/toolkit';
import { KEYS, loadJSON } from '../../utils/storage';
import { uid } from '../../utils/helpers';
import { deleteSubject } from '../subjects/subjectsSlice';

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: { items: loadJSON(KEYS.tasks, []) },
  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(data, userId) {
        return { payload: { ...data, id: uid(), userId, createdAt: new Date().toISOString() } };
      },
    },
    updateTask(state, action) {
      const i = state.items.findIndex((t) => t.id === action.payload.id);
      if (i !== -1) state.items[i] = { ...state.items[i], ...action.payload };
    },
    deleteTask(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    toggleTaskCompleted(state, action) {
      const task = state.items.find((t) => t.id === action.payload);
      if (task) task.status = task.status === 'completed' ? 'pending' : 'completed';
    },
  },
  extraReducers: (builder) => {
    // Quand une matière est supprimée, ses tâches sont détachées
    builder.addCase(deleteSubject, (state, action) => {
      state.items.forEach((t) => {
        if (t.subjectId === action.payload) t.subjectId = '';
      });
    });
  },
});

export const { addTask, updateTask, deleteTask, toggleTaskCompleted } = tasksSlice.actions;

export const selectTasks = createSelector(
  [(state) => state.tasks.items, (state) => state.auth.currentUser?.id],
  (items, userId) => items.filter((t) => t.userId === userId)
);

export default tasksSlice.reducer;
