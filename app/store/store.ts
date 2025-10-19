import { configureStore } from '@reduxjs/toolkit';
import todoReducer from './slices/todoSlice';

// Redux store configuration - yeh hamara main store hai jahan saara state store hota hai
export const store = configureStore({
  reducer: {
    todos: todoReducer, // todos slice ko store mein add kar rahe hain
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Date objects ko ignore karta hai serialization check mein
        ignoredActions: ['persist/PERSIST'],
        ignoredActionsPaths: ['meta.arg', 'payload.timestamp'],
        ignoredPaths: ['items.dates'],
      },
    }),
});

// TypeScript ke liye types export kar rahe hain
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
