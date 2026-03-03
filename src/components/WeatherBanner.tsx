import BgImage from "../images/bg-today-large.svg";
import LoadingIcon from "../images/icon-loading.svg";
import { getWeatherInfo } from "../utils/weatherCode";

type Props = {
  loading: boolean;
  city: string | null;
  temperature: number | null;
  weatherCode: number | null;
};

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function WeatherBanner({
  loading,
  city,
  temperature,
  weatherCode,
}: Props) {
  const today = new Date().toISOString().split("T")[0];
  const weatherInfo = weatherCode != null ? getWeatherInfo(weatherCode) : null;

  if (!loading && city && temperature != null && weatherInfo) {
    return (
      <div className="relative h-71.5 w-200 max-md:h-auto max-md:w-auto max-sm:flex">
        <img src={BgImage} alt="" className="w-full" />
        <div className="absolute top-2 left-6 flex justify-between gap-34 max-sm:flex-col max-sm:gap-4 max-sm:pl-20 sm:top-18 md:top-26">
          <div className="flex flex-col gap-3 font-bold max-sm:flex max-sm:flex-col max-sm:justify-center">
            <p className="text-2xl tracking-wide">
              {city == "Unknown location" ? "Bad city(" : city}
            </p>
            <p className="font-light text-(--neutral-2)">{formatDate(today)}</p>
          </div>
          <div className="flex flex-nowrap justify-center gap-4 text-nowrap">
            <img
              src={weatherInfo.icon}
              alt={weatherInfo.label}
              className="w-24 max-sm:w-8"
            />
            <p className="text-8xl italic max-sm:text-4xl">
              {Math.round(temperature)}°
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-71.5 w-200 flex-col items-center justify-center rounded-xl bg-(--neutral-7) pt-4 max-md:h-auto max-md:w-auto max-sm:flex">
      <img src={LoadingIcon} className="w-8" alt="icon of loading state" />
      <p className="pt-3 text-xl font-extralight tracking-wider">Loading...</p>
    </div>
  );
}
