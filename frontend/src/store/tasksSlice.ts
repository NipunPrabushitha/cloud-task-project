import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export type TaskStatus = "PENDING" | "COMPLETED";

export type TaskItem = {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  ownerUsername: string;
  createdAt: string;
};

type TasksState = {
  tasks: TaskItem[];
};

const initialState: TasksState = {
  tasks: [],
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer(state, action: PayloadAction<TaskItem>) {
        state.tasks.unshift(action.payload);
      },
      prepare(input: { title: string; description: string; ownerUsername: string }) {
        return {
          payload: {
            id: nanoid(),
            title: input.title,
            description: input.description,
            status: "PENDING" as const,
            ownerUsername: input.ownerUsername,
            createdAt: new Date().toISOString(),
          } satisfies TaskItem,
        };
      },
    },
    toggleTaskStatus(state, action: PayloadAction<{ id: string }>) {
      const task = state.tasks.find((t) => t.id === action.payload.id);
      if (!task) return;
      task.status = task.status === "COMPLETED" ? "PENDING" : "COMPLETED";
    },
    deleteTask(state, action: PayloadAction<{ id: string }>) {
      state.tasks = state.tasks.filter((t) => t.id !== action.payload.id);
    },
  },
});

export const { addTask, toggleTaskStatus, deleteTask } = tasksSlice.actions;
export default tasksSlice.reducer;

