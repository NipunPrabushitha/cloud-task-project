import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import usersReducer from "./usersSlice";
import tasksReducer from "./tasksSlice";
import filesReducer from "./filesSlice";
import { loadPersistedState, savePersistedState, type PersistedState } from "./storage";

const preloaded = loadPersistedState();

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    tasks: tasksReducer,
    files: filesReducer,
  },
  preloadedState: preloaded,
});

let saveTimer: number | undefined;
store.subscribe(() => {
  if (saveTimer) window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    const state = store.getState();
    const toPersist: PersistedState = {
      auth: { currentUser: state.auth.currentUser },
      users: { users: state.users.users },
      tasks: { tasks: state.tasks.tasks },
      files: { files: state.files.files },
    };
    savePersistedState(toPersist);
  }, 150);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

