import { createSlice } from '@reduxjs/toolkit';


const userFromStorage = JSON.parse(localStorage.getItem('auth'));


const authSlice = createSlice({
name: 'auth',
initialState: {
user: userFromStorage || null,
},
reducers: {
loginSuccess: (state, action) => {
state.user = action.payload;
localStorage.setItem('auth', JSON.stringify(action.payload));
},
logout: (state) => {
state.user = null;
localStorage.removeItem('auth');
},
},
});


export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;