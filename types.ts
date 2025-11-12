export interface Coordinates {
  lat: number;
  lng: number;
}

export type BusinessType = 'barber' | 'supermarket' | 'mechanic' | 'all';

export interface Business {
  id: number;
  name: string;
  type: BusinessType;
  location: Coordinates;
}

export interface PopulationPoint {
  location: Coordinates;
  density: number; // people per km^2
}

export interface AnalysisSuggestion {
  type: string;
  reasoning: string;
  recommendedScale: 'small' | 'medium' | 'large';
}

export interface AnalysisResult {
  summary: string;
  suggestions: AnalysisSuggestion[];
}

export interface AnalysisRequest {
  center: Coordinates;
  radius: number; // in km
  businessType: BusinessType;
  existingBusinesses: Business[];
  populationDensity: number; // average density in the area
}
