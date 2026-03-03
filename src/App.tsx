import { useEffect } from "react";
import Content from "./UI/Content";
import Header from "./UI/Header";
import useGeolocation from "./hooks/useGeolocation";
import { fetchWeatherByCoords } from "./store/weather-slice";
import { useAppDispatch, useAppSelector } from "./store/hooks";

export default function App() {
  const dispatch = useAppDispatch();
  const { coords, error: geoError } = useGeolocation();
  const units = useAppSelector((state) => state.units);
  const { latitude, longitude } = useAppSelector((state) => state.weather);

  useEffect(() => {
    if (coords) {
      dispatch(
        fetchWeatherByCoords({ lat: coords.lat, lon: coords.lon, units }),
      );
    }
  }, [coords, dispatch]);

  useEffect(() => {
    const lat = latitude ?? coords?.lat;
    const lon = longitude ?? coords?.lon;
    if (lat != null && lon != null) {
      dispatch(fetchWeatherByCoords({ lat, lon, units }));
    }
  }, [units, dispatch]);

  return (
    <>
      <main className="flex min-h-dvh flex-col bg-(--neutral-9) px-18 pt-8 font-[Bricolage_Grotesque] text-lg text-(--neutral-0) max-sm:w-auto max-sm:px-2 max-sm:py-2">
        <Header />
        {geoError && (
          <p className="pt-2 text-center text-sm text-red-400">{geoError}</p>
        )}
        <Content />
      </main>
      <footer className="static right-0 bottom-0 left-0 flex justify-center gap-2 pt-4 text-center text-white">
        &copy; 2026 PaJuloyDed. All right reserved.
        <a
          href="https://github.com/PaJuloyDedys"
          className="text-(--blue-color-1)"
        >
          Link to my github
        </a>
      </footer>
    </>
  );
}
