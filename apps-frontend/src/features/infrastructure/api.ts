import { apiClient } from '@/shared/lib/api-client';
import type { GeoStatus, InfraData, StrategicPoints } from './types';

export async function getGeoStatus(): Promise<GeoStatus> {
  const { data } = await apiClient.get<GeoStatus>('/api/status');
  return data;
}

export async function getInfrastructure(): Promise<InfraData> {
  const { data } = await apiClient.get<InfraData>('/api/infrastructure');
  return data;
}

export async function getStrategicPoints(): Promise<StrategicPoints> {
  const { data } = await apiClient.get<StrategicPoints>('/api/geo/points');
  return data;
}