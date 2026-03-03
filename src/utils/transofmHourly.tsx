type ApiHourly = {
  time: string[];
  temperature_2m: number[];
  weather_code: number[];
};

export type HourlyWeather = {
  time: string; // "14:00"
  fullDate: string; // "2025-08-05" — needed for day filtering
  temperature: number;
  weatherCode: number;
};

export function transformHourly(data: ApiHourly): HourlyWeather[] {
  if (!data?.time) return [];

  return data.time.map((isoTime, index) => ({
    fullDate: isoTime.split("T")[0],
    time: isoTime.split("T")[1].slice(0, 5),
    temperature: data.temperature_2m[index],
    weatherCode: data.weather_code[index],
  }));
}

export function selectHourlyByDate(
  hourly: HourlyWeather[],
  date: string,
): HourlyWeather[] {
  const todayStr = new Date().toISOString().split("T")[0];
  const currentHour = new Date().getHours();

  return hourly
    .filter(({ fullDate, time }) => {
      if (fullDate !== date) return false;
      if (date === todayStr) {
        return parseInt(time.slice(0, 2), 10) >= currentHour;
      }
      return true;
    })
    .slice(0, 8);
}

/**
 * Returns unique available dates from hourly data as "2025-08-05" strings.
 */
export function getAvailableDates(hourly: HourlyWeather[]): string[] {
  return [...new Set(hourly.map((h) => h.fullDate))];
}
