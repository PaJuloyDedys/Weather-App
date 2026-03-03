import { useState } from "react";
import Button from "./Button";
import SearchIcon from "../images/icon-search.svg";
import { fetchWeatherByCity, clearError } from "../store/weather-slice";
import { useAppDispatch, useAppSelector } from "../store/hooks";

export default function Search() {
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.weather);
  const units = useAppSelector((state) => state.units);
  const [query, setQuery] = useState("");

  function handleSearch() {
    const trimmed = query.trim();
    if (!trimmed) return;
    dispatch(clearError());
    dispatch(fetchWeatherByCity({ cityName: trimmed, units }));
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") handleSearch();
  }

  return (
    <div className="mt-12 flex flex-col items-center">
      <div className="flex items-center justify-center gap-4 max-md:flex-col lg:gap-4">
        <div className="flex w-90 gap-3 rounded-xl border-none bg-(--neutral-7) px-4 py-2 max-lg:h-12 max-lg:w-100 max-lg:px-6 max-md:text-2xl max-sm:flex max-sm:w-full max-sm:justify-center">
          <img src={SearchIcon} alt="Search icon" />
          <input
            className="focus:ring-offset-white) w-full focus:rounded-xs focus:ring-0 focus:ring-offset-1 focus:outline-none"
            placeholder="Search for a place..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
        </div>
        <Button type="button" onClick={handleSearch} disabled={loading}>
          {loading ? "Searching…" : "Search"}
        </Button>
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
