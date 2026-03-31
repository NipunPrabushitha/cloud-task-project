import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Role = "USER" | "ADMIN";

export type AuthUser = {
  username: string;
  name: string;
  role: Role;
};

type AuthState = {
  currentUser: AuthUser | null;
};

const initialState: AuthState = {
  currentUser: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCurrentUser(state, action: PayloadAction<AuthUser | null>) {
      state.currentUser = action.payload;
    },
    logout(state) {
      state.currentUser = null;
    },
  },
});

export const { setCurrentUser, logout } = authSlice.actions;
export default authSlice.reducer;

