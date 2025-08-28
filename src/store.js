import { configureStore } from '@reduxjs/toolkit'
import loginReducer from './loginSlice'
const preloadedState = {
  login: {
    isLoggedIn: localStorage.getItem('isLoggedIn') === 'true',
    user: JSON.parse(localStorage.getItem('user')),
    history: [],
    api:"AIzaSyDFNXMYol2edCsgmUag7bocEL1-Oxovf2A"
  },
};

export const store = configureStore({
  reducer: {
    login: loginReducer,
  },
  preloadedState,
})