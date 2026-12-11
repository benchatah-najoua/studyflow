import { createSlice } from '@reduxjs/toolkit';
import { KEYS, loadJSON } from '../../utils/storage';
import { uid } from '../../utils/helpers';

// Session : localStorage si "Se souvenir de moi", sinon sessionStorage
const localSession = loadJSON(KEYS.session, null);
const tempSession = loadJSON(KEYS.session, null, window.sessionStorage);

const initialState = {
  users: loadJSON(KEYS.users, []),
  currentUser: localSession || tempSession || null,
  remember: !!localSession,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    registerUser: {
      reducer(state, action) {
        state.users.push(action.payload);
      },
      prepare({ name, email, password }) {
        return {
          payload: {
            id: uid(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    loginUser(state, action) {
      const { user, remember } = action.payload;
      state.currentUser = { id: user.id, name: user.name, email: user.email };
      state.remember = !!remember;
    },
    logoutUser(state) {
      state.currentUser = null;
      state.remember = false;
    },
    resetPassword(state, action) {
      const { email, password } = action.payload;
      const user = state.users.find((u) => u.email === email.trim().toLowerCase());
      if (user) user.password = password;
    },
  },
});

export const { registerUser, loginUser, logoutUser, resetPassword } = authSlice.actions;
export default authSlice.reducer;
