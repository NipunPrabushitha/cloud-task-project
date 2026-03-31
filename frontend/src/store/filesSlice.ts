import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

export type StoredFile = {
  id: string;
  name: string;
  type: string;
  size: number;
  lastModified: number;
  ownerUsername: string;
  createdAt: string;
  dataUrl?: string;
};

type FilesState = {
  files: StoredFile[];
};

const initialState: FilesState = {
  files: [],
};

const filesSlice = createSlice({
  name: "files",
  initialState,
  reducers: {
    addFile: {
      reducer(state, action: PayloadAction<StoredFile>) {
        state.files.unshift(action.payload);
      },
      prepare(input: Omit<StoredFile, "id" | "createdAt">) {
        return {
          payload: {
            ...input,
            id: nanoid(),
            createdAt: new Date().toISOString(),
          } satisfies StoredFile,
        };
      },
    },
    deleteFile(state, action: PayloadAction<{ id: string }>) {
      state.files = state.files.filter((f) => f.id !== action.payload.id);
    },
  },
});

export const { addFile, deleteFile } = filesSlice.actions;
export default filesSlice.reducer;

