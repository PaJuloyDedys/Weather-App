import { getWeatherInfo } from "../utils/weatherCode";

type Props = {
  date?: string;
  weatherCode?: number;
  tempMax?: number;
  tempMin?: number;
};

function formatDay(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", { weekday: "short" });
}

export default function DailyForecast({
  date,
  weatherCode,
  tempMax,
  tempMin,
}: Props) {
  const hasData =
    date != null && weatherCode != null && tempMax != null && tempMin != null;
  const weatherInfo = hasData ? getWeatherInfo(weatherCode!) : null;

  if (hasData && weatherInfo) {
    return (
      <div className="child h-30.5 flex-1 rounded-xl border border-(--neutral-8) bg-(--neutral-7) px-2 py-4 max-md:h-auto">
        <div className="flex flex-col items-center justify-center gap-2">
          <p className="text-sm font-normal max-md:text-xl">
            {formatDay(date!)}
          </p>
          <img src={weatherInfo.icon} className="w-8" alt={weatherInfo.label} />
        </div>
        <div className="flex items-center justify-between px-3 pt-2 text-sm font-extralight tracking-wider max-md:px-6 max-md:text-xl">
          <p>{Math.round(tempMax!)}°</p>
          <p>{Math.round(tempMin!)}°</p>
        </div>
      </div>
    );
  }

  // Loading skeleton — empty card
  return (
    <div className="child h-30.5 flex-1 rounded-xl border border-(--neutral-8) bg-(--neutral-7) px-2 py-4" />
  );
}
