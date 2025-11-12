import { Business, PopulationPoint, BusinessType } from './types';

export const BUSINESS_TYPES: { value: BusinessType; label: string }[] = [
  { value: 'all', label: 'All Services' },
  { value: 'barber', label: 'Barber Shops' },
  { value: 'supermarket', label: 'Supermarkets' },
  { value: 'mechanic', label: 'Mechanics' },
];

export const MOCK_BUSINESSES: Business[] = [
  { id: 1, name: "Gent's Cut", type: 'barber', location: { lat: 45.47, lng: 9.18 } },
  { id: 2, name: 'SuperStore', type: 'supermarket', location: { lat: 45.45, lng: 9.20 } },
  { id: 3, name: "City Auto Repair", type: 'mechanic', location: { lat: 45.48, lng: 9.22 } },
  { id: 4, name: 'The Corner Shop', type: 'supermarket', location: { lat: 45.49, lng: 9.15 } },
  { id: 5, name: 'Sharp Styles', type: 'barber', location: { lat: 45.50, lng: 9.21 } },
  { id: 6, name: 'Quick Fix Auto', type: 'mechanic', location: { lat: 45.43, lng: 9.16 } },
  { id: 7, name: "The Modern Man", type: 'barber', location: { lat: 45.46, lng: 9.12 } },
  { id: 8, name: "MegaMart", type: 'supermarket', location: { lat: 45.51, lng: 9.19 } },
];

// Generates a grid of mock population data for the heatmap
export const MOCK_POPULATION_DATA: PopulationPoint[] = Array.from({ length: 400 }).map((_, index) => {
  const row = Math.floor(index / 20);
  const col = index % 20;
  
  // Create clusters of high density
  const isCluster1 = (row > 5 && row < 10 && col > 5 && col < 10);
  const isCluster2 = (row > 14 && row < 18 && col > 13 && col < 18);

  let density;
  if (isCluster1) {
    density = 10000 + Math.random() * 5000;
  } else if (isCluster2) {
    density = 8000 + Math.random() * 4000;
  } else {
    density = 500 + Math.random() * 2000;
  }

  return {
    location: {
      lat: 45.40 + (row * 0.01),
      lng: 9.10 + (col * 0.01),
    },
    density: density,
  };
});

export const MAP_CENTER_DEFAULT = { lat: 45.4642, lng: 9.1900 }; // Milan
export const MAP_BOUNDS = {
  minLat: 45.40,
  maxLat: 45.60,
  minLng: 9.10,
  maxLng: 9.30,
};
