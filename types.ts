
export enum Role {
  CIVILIAN = 'Civilian',
  FINDER = 'Finder',
}

export interface Geolocation {
  latitude: number;
  longitude: number;
}

export interface VehicleReport {
  id: string;
  vin: string;
  vinPhotoBase64: string;
  locationDescription: string;
  geolocation: Geolocation | null;
  timestamp: string;
  make?: string;
  model?: string;
  color?: string;
  reporterEmail: string;
}
