import Button from "./Button";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  setTemperatureUnit,
  setWindUnit,
  setPrecipitationUnit,
  setImperial,
  setMetric,
} from "../store/units-slice";

export default function UnitsDropdown() {
  const dispatch = useAppDispatch();
  const units = useAppSelector((state) => state.units);

  const isImperial =
    units.temperature === "fahrenheit" &&
    units.wind === "mph" &&
    units.precipitation === "inch";

  return (
    <div className="absolute right-0 z-20 mt-2.5 flex w-64 flex-col gap-2.5 rounded-xl border border-(--neutral-3) bg-(--neutral-7) px-3 py-2 font-light tracking-wide">
      {/* One-click preset toggle */}
      <Button
        type="dropdown"
        onClick={() => dispatch(isImperial ? setMetric() : setImperial())}
        active={isImperial}
      >
        {isImperial ? "Switch to Metric" : "Switch to Imperial"}
      </Button>

      <p className="px-1 text-base text-(--neutral-3)">Temperature</p>
      <Button
        type="dropdown"
        onClick={() => dispatch(setTemperatureUnit("celsius"))}
        active={units.temperature === "celsius"}
      >
        Celsius (°C)
      </Button>
      <Button
        type="dropdown"
        onClick={() => dispatch(setTemperatureUnit("fahrenheit"))}
        active={units.temperature === "fahrenheit"}
      >
        Fahrenheit (°F)
      </Button>

      <p className="border-t border-(--neutral-5) px-1 pt-2 text-base text-(--neutral-3)">
        Wind speed
      </p>
      <Button
        type="dropdown"
        onClick={() => dispatch(setWindUnit("kmh"))}
        active={units.wind === "kmh"}
      >
        km/h
      </Button>
      <Button
        type="dropdown"
        onClick={() => dispatch(setWindUnit("mph"))}
        active={units.wind === "mph"}
      >
        mph
      </Button>

      <p className="border-t border-(--neutral-5) px-1 pt-1.5 text-base text-(--neutral-3)">
        Precipitation
      </p>
      <Button
        type="dropdown"
        onClick={() => dispatch(setPrecipitationUnit("mm"))}
        active={units.precipitation === "mm"}
      >
        Millimeters (mm)
      </Button>
      <Button
        type="dropdown"
        onClick={() => dispatch(setPrecipitationUnit("inch"))}
        active={units.precipitation === "inch"}
      >
        Inches (in)
      </Button>
    </div>
  );
}
