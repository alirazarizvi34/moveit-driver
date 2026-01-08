export interface markerType {
  title: string;
  lat: number;
  lon: number;
  neighborhood: string;
  city: string;
  state: string;
  map_type: string;
  type: 'p' | 'd' | string;
}
