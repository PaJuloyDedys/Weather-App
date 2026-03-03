import { getWeatherInfo } from "../utils/weatherCode";

type Props = {
  time?: string;
  temperature?: number;
  weatherCode?: number;
};

export default function ForecastItem({
  time,
  temperature,
  weatherCode,
}: Props) {
  const hasData = time != null && temperature != null && weatherCode != null;
  const weatherInfo = hasData ? getWeatherInfo(weatherCode!) : null;

  return (
    <div className="flex h-14 items-center justify-between rounded-xl border border-(--neutral-8) bg-(--neutral-6) px-1.5 py-1">
      <div className="flex flex-nowrap items-center gap-1">
        {weatherInfo ? (
          <img
            className="w-12"
            src={weatherInfo.icon}
            alt={weatherInfo.label}
          />
        ) : (
          <div className="w-12" />
        )}
        <p className="text-base tracking-wide">{time ?? ""}</p>
      </div>
      <p className="pr-3 text-sm font-light">
        {temperature != null ? `${Math.round(temperature)}°` : ""}
      </p>
    </div>
  );
}
