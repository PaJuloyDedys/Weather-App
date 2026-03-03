import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

/* ================= TYPES ================= */

export type TemperatureUnit = "celsius" | "fahrenheit";
export type WindUnit = "kmh" | "mph";
export type PrecipitationUnit = "mm" | "inch";

type UnitsState = {
  temperature: TemperatureUnit;
  wind: WindUnit;
  precipitation: PrecipitationUnit;
};

/* ================= INITIAL STATE ================= */

const initialState: UnitsState = {
  temperature: "celsius",
  wind: "kmh",
  precipitation: "mm",
};

/* ================= SLICE ================= */

export const unitsSlice = createSlice({
  name: "units",
  initialState,
  reducers: {
    setTemperatureUnit(state, action: PayloadAction<TemperatureUnit>) {
      state.temperature = action.payload;
    },
    setWindUnit(state, action: PayloadAction<WindUnit>) {
      state.wind = action.payload;
    },
    setPrecipitationUnit(state, action: PayloadAction<PrecipitationUnit>) {
      state.precipitation = action.payload;
    },
    // One-click preset: switch all to imperial
    setImperial(state) {
      state.temperature = "fahrenheit";
      state.wind = "mph";
      state.precipitation = "inch";
    },
    // One-click preset: switch all to metric
    setMetric(state) {
      state.temperature = "celsius";
      state.wind = "kmh";
      state.precipitation = "mm";
    },
  },
});

export const {
  setTemperatureUnit,
  setWindUnit,
  setPrecipitationUnit,
  setImperial,
  setMetric,
} = unitsSlice.actions;

export default unitsSlice.reducer;
