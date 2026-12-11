
import { createSlice } from '@reduxjs/toolkit';
import { KEYS, loadJSON } from '../../utils/storage';
import { uid } from '../../utils/helpers';
import { deleteSubject } from '../subjects/subjectsSlice';

const tasksSlice = createSlice({
  name: 'tasks',

  initialState: {
    items: loadJSON(KEYS.tasks, [])
  },

  reducers: {
    addTask: (state, action) => {
      state.items.push({
        ...action.payload,
        id: uid(),
        createdAt: new Date().toISOString()
      });
    },

    updateTask: (state, action) => {
      const task = state.items.find(t => t.id === action.payload.id);

      if (task) {
        Object.assign(task, action.payload);
      }
    },

    deleteTask: (state, action) => {
      state.items = state.items.filter(t => t.id !== action.payload);
    },

    toggleTaskCompleted: (state, action) => {
      const task = state.items.find(t => t.id === action.payload);

      if (task) {
        task.status = task.status === 'completed'
          ? 'pending'
          : 'completed';
      }
    }
  },

  extraReducers: (builder) => {
    builder.addCase(deleteSubject, (state, action) => {
      state.items.forEach(task => {
        if (task.subjectId === action.payload) {
          task.subjectId = '';
        }
      });
    });
  }
});

export const {
  addTask,
  updateTask,
  deleteTask,
  toggleTaskCompleted
} = tasksSlice.actions;

export const selectTasks = (state) => {
  const userId = state.auth.currentUser?.id;

  return state.tasks.items.filter(t => t.userId === userId);
};

export default tasksSlice.reducer;
