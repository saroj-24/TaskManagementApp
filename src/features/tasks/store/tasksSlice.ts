import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { FilterType, LocalTask } from '../types';

interface TasksState {
  localTasks: LocalTask[];
  activeFilter: FilterType;
  statusOverrides: Record<string, boolean>;
  deletedApiTaskIds: number[];
}

const initialState: TasksState = {
  localTasks: [],
  activeFilter: 'all',
  statusOverrides: {},
  deletedApiTaskIds: [],
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addLocalTask(state, action: PayloadAction<LocalTask>) {
      state.localTasks.unshift(action.payload);
    },

    setFilter(state, action: PayloadAction<FilterType>) {
      state.activeFilter = action.payload;
    },

    toggleLocalTaskStatus(state, action: PayloadAction<number>) {
      const task = state.localTasks.find(t => t.id === action.payload);

      if (task) {
        task.completed = !task.completed;
      }
    },

    setApiTaskStatus(state, action: PayloadAction<{ id: number; completed: boolean }>) {
      state.statusOverrides[String(action.payload.id)] = action.payload.completed;
    },

    removeLocalTask(state, action: PayloadAction<number>) {
      state.localTasks = state.localTasks.filter(t => t.id !== action.payload);
    },

    removeApiTask(state, action: PayloadAction<number>) {
      if (!state.deletedApiTaskIds.includes(action.payload)) {
        state.deletedApiTaskIds.push(action.payload);
      }

      delete state.statusOverrides[String(action.payload)];
    },
  },
});

export const {
  addLocalTask,
  setFilter,
  toggleLocalTaskStatus,
  setApiTaskStatus,
  removeLocalTask,
  removeApiTask,
} = tasksSlice.actions;

export const tasksReducer = tasksSlice.reducer;
