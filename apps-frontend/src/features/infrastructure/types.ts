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
