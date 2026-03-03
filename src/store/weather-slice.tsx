import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { transformDaily } from "../utils/transformDaily";
import { transformHourly } from "../utils/transofmHourly";
import type { DailyWeather } from "../utils/transformDaily";
import type { HourlyWeather } from "../utils/transofmHourly";
import type {
  TemperatureUnit,
  WindUnit,
  PrecipitationUnit,
} from "./units-slice";

/* ================= TYPES ================= */

type CurrentWeather = {
  temperature: number;
  apparentTemperature: number;
  weatherCode: number;
  windSpeed: number;
  humidity: number;
  precipitation: number;
};

export type WeatherState = {
  city: string | null;
  latitude: number | null;
  longitude: number | null;
  current: CurrentWeather | null;
  daily: DailyWeather[];
  hourly: HourlyWeather[];
  loading: boolean;
  error: string | null;
};

// Units params passed into thunks so the API returns the right values
export type UnitParams = {
  temperature: TemperatureUnit;
  wind: WindUnit;
  precipitation: PrecipitationUnit;
};

/* ================= HELPERS ================= */

async function fetchCityName(lat: number, lon: number): Promise<string> {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
      { headers: { "Accept-Language": "en" } },
    );
    if (!res.ok) return "Unknown location";
    const data = await res.json();
    return (
      data.address?.city ??
      data.address?.town ??
      data.address?.village ??
      data.address?.county ??
      "Unknown location"
    );
  } catch {
    return "Unknown location";
  }
}

async function fetchWeatherData(lat: number, lon: number, units: UnitParams) {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,relative_humidity_2m,precipitation` +
      `&hourly=temperature_2m,weather_code&forecast_hours=168` +
      `&daily=weather_code,temperature_2m_max,temperature_2m_min` +
      `&temperature_unit=${units.temperature}` +
      `&wind_speed_unit=${units.wind}` +
      `&precipitation_unit=${units.precipitation}` +
      `&timezone=auto`,
  );
  if (!res.ok) throw new Error("Failed to fetch weather data");
  return res.json();
}

function buildPayload(data: any, lat: number, lon: number, city: string) {
  return {
    city,
    latitude: lat,
    longitude: lon,
    current: {
      temperature: data.current.temperature_2m,
      apparentTemperature: data.current.apparent_temperature,
      weatherCode: data.current.weather_code,
      windSpeed: data.current.wind_speed_10m,
      humidity: data.current.relative_humidity_2m,
      precipitation: data.current.precipitation,
    },
    daily: transformDaily(data.daily),
    hourly: transformHourly(data.hourly),
  };
}

/* ================= ASYNC THUNKS ================= */

export const fetchWeatherByCoords = createAsyncThunk(
  "weather/fetchByCoords",
  async (
    { lat, lon, units }: { lat: number; lon: number; units: UnitParams },
    { rejectWithValue },
  ) => {
    try {
      const [data, city] = await Promise.all([
        fetchWeatherData(lat, lon, units),
        fetchCityName(lat, lon),
      ]);
      return buildPayload(data, lat, lon, city);
    } catch (err) {
      return rejectWithValue(
        err instanceof Error ? err.message : "Something went wrong",
      );
    }
  },
);

export const fetchWeatherByCity = createAsyncThunk(
  "weather/fetchByCity",
  async (
    { cityName, units }: { cityName: string; units: UnitParams },
    { rejectWithValue },
  ) => {
    try {
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(cityName)}&format=json&limit=1`,
        { headers: { "Accept-Language": "en" } },
      );
      if (!geoRes.ok) throw new Error("Geocoding request failed");
      const geoData = await geoRes.json();

      if (!geoData.length) {
        return rejectWithValue(`No results found for "${cityName}"`);
      }

      const lat = parseFloat(geoData[0].lat);
      const lon = parseFloat(geoData[0].lon);
      const city = geoData[0].display_name.split(",")[0];
      const data = await fetchWeatherData(lat, lon, units);

      return buildPayload(data, lat, lon, city);
    } catch (err) {
      return rejectWithValue(
        err instanceof Error ? err.message : "Something went wrong",
      );
    }
  },
);

/* ================= SLICE ================= */

const initialState: WeatherState = {
  city: null,
  latitude: null,
  longitude: null,
  current: null,
  daily: [],
  hourly: [],
  loading: false,
  error: null,
};

function setPending(state: WeatherState) {
  state.loading = true;
  state.error = null;
}

function setFulfilled(
  state: WeatherState,
  payload: Omit<WeatherState, "loading" | "error">,
) {
  state.loading = false;
  state.city = payload.city;
  state.latitude = payload.latitude;
  state.longitude = payload.longitude;
  state.current = payload.current;
  state.daily = payload.daily;
  state.hourly = payload.hourly;
}

function setRejected(state: WeatherState, message: string) {
  state.loading = false;
  state.error = message;
}

export const weatherSlice = createSlice({
  name: "weather",
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWeatherByCoords.pending, (state) => setPending(state))
      .addCase(fetchWeatherByCoords.fulfilled, (state, action) =>
        setFulfilled(state, action.payload),
      )
      .addCase(fetchWeatherByCoords.rejected, (state, action) =>
        setRejected(state, action.payload as string),
      );

    builder
      .addCase(fetchWeatherByCity.pending, (state) => setPending(state))
      .addCase(fetchWeatherByCity.fulfilled, (state, action) =>
        setFulfilled(state, action.payload),
      )
      .addCase(fetchWeatherByCity.rejected, (state, action) =>
        setRejected(state, action.payload as string),
      );
  },
});

export const { clearError } = weatherSlice.actions;
export default weatherSlice.reducer;
