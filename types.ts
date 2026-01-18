export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  photoUrl?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  email: string;
  relation: string;
}

export interface Location {
  lat: number;
  lng: number;
  accuracy?: number;
  timestamp: number;
}

export enum AppRoute {
  AUTH = 'auth',
  DASHBOARD = 'dashboard',
  SETTINGS = 'settings',
  MAP_SHARE = 'map_share',
  AI_SAFETY = 'ai_safety'
}

export interface SosEvent {
  triggeredAt: number;
  location: Location;
  status: 'active' | 'resolved' | 'false_alarm';
}