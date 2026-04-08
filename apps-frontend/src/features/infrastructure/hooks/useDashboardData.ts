import { useEffect, useState } from 'react';
import { getGeoStatus, getInfrastructure } from '../api';
import type { GeoStatus, InfraData } from '../types';

export interface DashboardDataState {
  status: GeoStatus | null;
  infra: InfraData | null;
  engineUnreachable: boolean;
}

export function useDashboardData(): DashboardDataState {
  const [status, setStatus] = useState<GeoStatus | null>(null);
  const [infra, setInfra] = useState<InfraData | null>(null);
  const [engineUnreachable, setEngineUnreachable] = useState(false);

  useEffect(() => {
    let cancelled = false;

    getGeoStatus()
      .then((data) => {
        if (!cancelled) setStatus(data);
      })
      .catch(() => {
        if (!cancelled) setEngineUnreachable(true);
      });

    getInfrastructure()
      .then((data) => {
        if (!cancelled) setInfra(data);
      })
      .catch((err) => {
        console.error('Erreur Infra:', err);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { status, infra, engineUnreachable };
}
