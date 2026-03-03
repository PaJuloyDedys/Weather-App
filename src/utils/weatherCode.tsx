import SunnyIcon from "../images/icon-sunny.webp";
import PartlyCloudyIcon from "../images/icon-partly-cloudy.webp";
import OvercastIcon from "../images/icon-overcast.webp";
import FogIcon from "../images/icon-fog.webp";
import DrizzleIcon from "../images/icon-drizzle.webp";
import RainIcon from "../images/icon-rain.webp";
import SnowIcon from "../images/icon-snow.webp";
import StormIcon from "../images/icon-storm.webp";

export type WeatherInfo = {
  label: string;
  icon: string;
};

export function getWeatherInfo(code: number): WeatherInfo {
  if (code === 0) return { label: "Sunny", icon: SunnyIcon };
  if (code <= 2) return { label: "Partly Cloudy", icon: PartlyCloudyIcon };
  if (code === 3) return { label: "Overcast", icon: OvercastIcon };
  if (code <= 49) return { label: "Foggy", icon: FogIcon };
  if (code <= 59) return { label: "Drizzle", icon: DrizzleIcon };
  if (code <= 69) return { label: "Rain", icon: RainIcon };
  if (code <= 79) return { label: "Snow", icon: SnowIcon };
  if (code <= 82) return { label: "Rain Showers", icon: RainIcon };
  if (code <= 86) return { label: "Snow Showers", icon: SnowIcon };
  if (code <= 99) return { label: "Thunderstorm", icon: StormIcon };
  return { label: "Overcast", icon: OvercastIcon };
}
