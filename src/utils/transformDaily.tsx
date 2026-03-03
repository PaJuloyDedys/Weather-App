type ApiDaily = {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
};

export type DailyWeather = {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
};

export function transformDaily(data: ApiDaily): DailyWeather[] {
  if (!data?.time) return [];

  return data.time.map((date, index) => ({
    date,
    weatherCode: data.weather_code[index],
    tempMax: data.temperature_2m_max[index],
    tempMin: data.temperature_2m_min[index],
  }));
}
