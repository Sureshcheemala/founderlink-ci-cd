import { createSlice } from "@reduxjs/toolkit";

// 🔥 helper to get stored auth
const getStoredAuth = () => {
  const token = localStorage.getItem("token");
  const refreshToken = localStorage.getItem("refreshToken");
  const email = localStorage.getItem("email");
  const role = localStorage.getItem("role");

  if (token && email && role) {
    return {
      user: { email, role },
      token,
      refreshToken,
      isAuthenticated: true,
    };
  }

  return {
    user: null,
    token: null,
    refreshToken: null,
    isAuthenticated: false,
  };
};

const initialAuth = getStoredAuth();

const initialState = {
  ...initialAuth,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {

    loginSuccess: (state, action) => {
      const { token, refreshToken, email, role } = action.payload;

      state.token = token;
      state.refreshToken = refreshToken;
      state.user = { email, role };
      state.isAuthenticated = true;

      localStorage.setItem("token", token);
      if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("email", email);
      localStorage.setItem("role", role);
    },

    tokenRefreshed: (state, action) => {
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("refreshToken", action.payload.refreshToken);
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.refreshToken = null;
      state.isAuthenticated = false;

      // 🔥 clear all auth-related storage
      localStorage.clear();
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    setError: (state, action) => {
      state.error = action.payload;
    },

    clearError: (state) => {
      state.error = null;
    },
  },
});

export const {
  loginSuccess,
  tokenRefreshed,
  logout,
  setLoading,
  setError,
  clearError,
} = authSlice.actions;

export default authSlice.reducer;