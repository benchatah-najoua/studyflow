
import { createSlice } from '@reduxjs/toolkit';
import { KEYS, loadJSON } from '../../utils/storage';
import { uid } from '../../utils/helpers';

// Get saved session
const localSession = loadJSON(KEYS.session, null);
const tempSession = loadJSON(KEYS.session, null, window.sessionStorage);

// Initial State
const initialState = {
  users: loadJSON(KEYS.users, []),
  currentUser: localSession || tempSession || null,
  remember: !!localSession,
};

// Create Auth Slice
const authSlice = createSlice({
  name: 'auth',
  initialState,

  reducers: {

    // Register
    registerUser(state, action) {
      const user = {
        ...action.payload,
        id: uid()
      };

      state.users.push(user);
    },

    // Login
    loginUser(state, action) {
      const user = action.payload.user;

      state.currentUser = {
        id: user.id,
        name: user.name,
        email: user.email
      };

      state.remember = !!action.payload.remember;
    },

    // Logout
    logoutUser(state) {
      state.currentUser = null;
      state.remember = false;
    },

    // Reset Password
    resetPassword(state, action) {
      const email = action.payload.email.trim().toLowerCase();
      const password = action.payload.password;

      const user = state.users.find((u) => u.email === email);

      if (user) {
        user.password = password;
      }
    }
  }
});

// Create new user
export const registerUserWithPrepare = authSlice.actions.registerUser;

// Export Actions
export const {
  loginUser,
  logoutUser,
  resetPassword
} = authSlice.actions;

export default authSlice.reducer;
