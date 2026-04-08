export interface GeoStatus {
  status: string;
  message: string;
  analyzed_zones: string[];
}

export interface Cable {
  id: string;
  name: string;
  length: string;
  status: 'active' | 'maintenance' | 'deploying';
  landing_points: string[];
}

export interface InfraData {
  category: string;
  focus_city: string;
  items: Cable[];
}

export interface StrategicPoints {
  type: string;
  features: Feature[];
}

export interface Feature {
  type: string;
  properties: { name: string; importance: string };
  geometry: { type: string; coordinates: number[] };
}