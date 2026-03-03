import DailyForecast from "./DailyForecast";
import WeatherBanner from "./WeatherBanner";
import WeatherData from "./WeatherData";
import { useAppSelector } from "../store/hooks";

export default function WeatherContent() {
  const { current, daily, city, loading } = useAppSelector(
    (state) => state.weather,
  );

  return (
    <main className="max-md:flex max-md:w-full max-md:flex-col max-md:justify-center">
      <WeatherBanner
        loading={loading}
        city={city}
        temperature={current?.temperature ?? null}
        weatherCode={current?.weatherCode ?? null}
      />
      <WeatherData
        loading={loading}
        feelsLike={current?.apparentTemperature ?? null}
        humidity={current?.humidity ?? null}
        wind={current?.windSpeed ?? null}
        precipitation={current?.precipitation ?? null}
      />
      <p className="pt-8 pb-2 text-xl tracking-wider max-md:pb-4 max-md:text-3xl">
        Daily forecast
      </p>
      <div className="grid grid-flow-col grid-rows-3 gap-2.5 sm:grid-rows-2 md:flex">
        {loading || daily.length === 0
          ? // Show 8 empty skeleton cards while loading
            [...Array(8)].map((_, i) => <DailyForecast key={i} />)
          : daily.map((day) => (
              <DailyForecast
                key={day.date}
                date={day.date}
                weatherCode={day.weatherCode}
                tempMax={day.tempMax}
                tempMin={day.tempMin}
              />
            ))}
      </div>
    </main>
  );
}
