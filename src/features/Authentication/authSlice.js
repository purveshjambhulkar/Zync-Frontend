import { createSlice } from "@reduxjs/toolkit";

const rawUser = localStorage.getItem("user");
let parsedUser = null;

try {
  parsedUser = rawUser ? JSON.parse(rawUser) : null;
} catch (e) {
  parsedUser = null;
}

const token = localStorage.getItem("token");

const initialState = {
  user: parsedUser,
  token: token || null,
};


export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    register: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
});

export const { login, register, logout } = authSlice.actions;

export default authSlice.reducer;
