import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { baseApi } from "./baseApi";
import {
  useDispatch,
  useSelector,
  type TypedUseSelectorHook,
} from "react-redux";
import { quizSlice } from "./quizSlice";

const reducers = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,
  quiz: quizSlice.reducer,
});

export const store = configureStore({
  reducer: reducers,
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(baseApi.middleware);
  },
});

store.subscribe(() => {
  try {
    localStorage.setItem("quiz", JSON.stringify(store.getState().quiz));
  } catch (error) {
    console.error("Failed to save quiz state:", error);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
