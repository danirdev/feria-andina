import { configureStore } from "@reduxjs/toolkit";
import feriaReducer from "./feriaSlice";

export const store = configureStore({
  reducer: {
    feria: feriaReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

