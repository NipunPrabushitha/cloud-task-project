import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Role } from "./authSlice";

export type LocalUser = {
  username: string;
  password: string;
  name: string;
  role: Role;
};

type UsersState = {
  users: LocalUser[];
};

const initialState: UsersState = {
  users: [
    // Default admin so you can log in immediately.
    { username: "admin", password: "admin", name: "Administrator", role: "ADMIN" },
  ],
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    registerUser(state, action: PayloadAction<LocalUser>) {
      const exists = state.users.some((u) => u.username.toLowerCase() === action.payload.username.toLowerCase());
      if (exists) return;
      state.users.push(action.payload);
    },
  },
});

export const { registerUser } = usersSlice.actions;
export default usersSlice.reducer;

