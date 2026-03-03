import { useEffect, useState } from "react";

type Coords = {
  lat: number;
  lon: number;
};

type GeolocationState = {
  coords: Coords | null;
  loading: boolean;
  error: string | null;
};

/**
 * Responsible for ONE thing only: getting the user's GPS coordinates.
 * Weather fetching is Redux's job — not this hook's.
 */
export default function useGeolocation(): GeolocationState {
  const [coords, setCoords] = useState<Coords | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );
  }, []);

  return { coords, loading, error };
}
