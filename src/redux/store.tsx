import { configureStore } from '@reduxjs/toolkit';
import shopReducer from "./shopSlice";
import languageReducer from "./languageSlice";

export const store = configureStore({
  reducer: {
    cart: shopReducer,
    language: languageReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;