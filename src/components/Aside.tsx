import { useState, useRef, useEffect } from "react";
import ForecastItem from "./ForecastItem";
import DropdownIcon from "../images/icon-dropdown.svg";
import { useAppSelector } from "../store/hooks";
import { selectHourlyByDate, getAvailableDates } from "../utils/transofmHourly";

// "2025-08-05" → "Monday"  |  today → "Today"
function formatDayLabel(dateStr: string): string {
  const todayStr = new Date().toISOString().split("T")[0];
  if (dateStr === todayStr) return "Today";
  return new Date(dateStr).toLocaleDateString("en-US", { weekday: "long" });
}

export default function Aside() {
  const { hourly, loading } = useAppSelector((state) => state.weather);

  const todayStr = new Date().toISOString().split("T")[0];
  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const availableDates = getAvailableDates(hourly);
  const filteredHourly = selectHourlyByDate(hourly, selectedDate);

  useEffect(() => {
    setSelectedDate(todayStr);
    setIsOpen(false);
  }, [hourly]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="h-min rounded-2xl bg-(--neutral-7) px-3.5 py-3 text-base max-lg:w-200 max-md:w-full">
      <header className="flex w-74 items-center justify-between font-light max-lg:w-auto">
        <p className="tracking-wider">Hourly forecast</p>

        {/* Day picker button + dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen((o) => !o)}
            className="flex items-center justify-between gap-5 rounded-xl bg-(--neutral-6) px-3 py-1.5 transition delay-75 hover:bg-(--neutral-5) focus:bg-(--neutral-6) focus:ring-0 focus:ring-offset-1 focus:outline-none"
          >
            <span>{formatDayLabel(selectedDate)}</span>
            <img
              src={DropdownIcon}
              alt="dropdown"
              className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            />
          </button>

          {isOpen && availableDates.length > 0 && (
            <div className="absolute right-0 z-10 mt-2 w-44 rounded-xl border border-(--neutral-5) bg-(--neutral-7) py-1.5 shadow-lg">
              {availableDates.map((date) => (
                <button
                  key={date}
                  onClick={() => {
                    setSelectedDate(date);
                    setIsOpen(false);
                  }}
                  className={`w-full px-4 py-2 text-left text-sm font-light tracking-wide transition delay-75 hover:bg-(--neutral-6) focus:outline-none ${selectedDate === date ? "bg-(--neutral-6) font-normal" : ""}`}
                >
                  {formatDayLabel(date)}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      <aside className="flex flex-col gap-2.5 pt-3 max-lg:grid max-lg:grid-flow-col max-lg:grid-rows-3 max-lg:gap-4 max-md:flex">
        {loading || hourly.length === 0
          ? [...Array(8)].map((_, i) => <ForecastItem key={i} />)
          : filteredHourly.map((item) => (
              <ForecastItem
                key={`${item.fullDate}-${item.time}`}
                time={item.time}
                temperature={item.temperature}
                weatherCode={item.weatherCode}
              />
            ))}
      </aside>
    </div>
  );
}
