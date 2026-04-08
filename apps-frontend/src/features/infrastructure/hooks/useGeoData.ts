import { useState, useEffect } from 'react';
import { getStrategicPoints } from '../api';
import type { StrategicPoints } from '../types';

export interface GeoDataState {
  data: StrategicPoints | null;
  loading: boolean;
  error: string | null;
}

export function useGeoData(): GeoDataState {
  const [data, setData] = useState<StrategicPoints | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getStrategicPoints().then((data) => {
      if (!cancelled) setData(data);
    }).catch((error) => {
      if (!cancelled) setError(error);
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => { cancelled = true; };
  }, []);
  return { data, loading, error };
}