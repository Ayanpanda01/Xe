import { createSlice } from '@reduxjs/toolkit';
const persistedLogin = localStorage.getItem('isLoggedIn') === 'true';
const persistedUser = JSON.parse(localStorage.getItem('user'));

const initialState = {
  isLoggedIn: persistedLogin,
  user: persistedUser,
  history: [],
  api:"AIzaSyDFNXMYol2edCsgmUag7bocEL1-Oxovf2A"
};

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    addHistory: (state, action) => {
      state.history.unshift(action.payload);
    },
    login: (state, action) => {
      state.isLoggedIn = true;
      state.user = action.payload;
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('user', JSON.stringify(action.payload));

    },
    logout: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      localStorage.removeItem('isLoggedIn');
      localStorage.removeItem('user');
    },
  },
});

export const { login, logout, addHistory } = loginSlice.actions;
export default loginSlice.reducer;
