import { useAppSelector } from "../store/hooks";

type Props = {
  loading: boolean;
  feelsLike: number | null;
  humidity: number | null;
  wind: number | null;
  precipitation: number | null;
};

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="child flex h-24 flex-1 flex-col gap-3 rounded-xl border border-(--neutral-8) bg-(--neutral-7) px-4 py-2 pl-5">
      <p className="text-lg font-extralight text-(--neutral-3)">{label}</p>
      <p className="text-2xl font-extralight">{value}</p>
    </div>
  );
}

export default function WeatherData({
  loading,
  feelsLike,
  humidity,
  wind,
  precipitation,
}: Props) {
  const units = useAppSelector((state) => state.units);

  const tempSymbol = units.temperature === "celsius" ? "°C" : "°F";
  const windLabel = units.wind === "kmh" ? "km/h" : "mph";
  const precipLabel = units.precipitation === "mm" ? "mm" : "in";

  const feels =
    !loading && feelsLike != null
      ? `${Math.round(feelsLike)}${tempSymbol}`
      : "—";
  const hum = !loading && humidity != null ? `${humidity}%` : "—";
  const windVal =
    !loading && wind != null ? `${Math.round(wind)} ${windLabel}` : "—";
  const precip =
    !loading && precipitation != null ? `${precipitation} ${precipLabel}` : "—";

  return (
    <div className="mt-4.5 flex gap-4 max-md:grid max-md:h-auto max-md:grid-flow-col max-md:grid-rows-2">
      <StatCard label="Feels like" value={feels} />
      <StatCard label="Humidity" value={hum} />
      <StatCard label="Wind" value={windVal} />
      <StatCard label="Precipitation" value={precip} />
    </div>
  );
}
