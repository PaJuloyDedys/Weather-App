import { configureStore } from "@reduxjs/toolkit";
import weatherReducer from "./weather-slice";
import unitsReducer from "./units-slice";

export const store = configureStore({
  reducer: {
    weather: weatherReducer,
    units: unitsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
