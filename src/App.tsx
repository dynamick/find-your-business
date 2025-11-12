import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { MapView } from './components/MapView';
import { SuggestionsPanel } from './components/SuggestionsPanel';
import { LoadingIcon } from './components/icons/LoadingIcon';
import { Coordinates, BusinessType, AnalysisResult } from './types';
import { MAP_CENTER_DEFAULT } from './constants';
import { analyzeBusinessOpportunities } from './services/geminiService';
import { MOCK_BUSINESSES, MOCK_POPULATION_DATA } from './constants';

// Helper function to calculate distance between two coordinates
const getDistance = (coord1: Coordinates, coord2: Coordinates): number => {
    const R = 6371; // Radius of the Earth in km
    const dLat = (coord2.lat - coord1.lat) * (Math.PI / 180);
    const dLng = (coord2.lng - coord1.lng) * (Math.PI / 180);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(coord1.lat * (Math.PI / 180)) * Math.cos(coord2.lat * (Math.PI / 180)) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};

export default function App() {
  const [analysisCenter, setAnalysisCenter] = useState<Coordinates | null>(null);
  const [radius, setRadius] = useState<number>(2); // in km
  const [businessType, setBusinessType] = useState<BusinessType>('all');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [initialCenter, setInitialCenter] = useState<Coordinates>(MAP_CENTER_DEFAULT);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setInitialCenter({ lat: latitude, lng: longitude });
        setAnalysisCenter({ lat: latitude, lng: longitude });
      },
      (error) => {
        console.warn(`Could not get geolocation: ${error.message}. Using default location.`);
        setAnalysisCenter(MAP_CENTER_DEFAULT);
      }
    );
  }, []);

  const handleAnalysis = useCallback(async () => {
    if (!analysisCenter) return;

    setLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      // Filter businesses and population data within the radius
      const businessesInRadius = MOCK_BUSINESSES.filter(b => getDistance(analysisCenter, b.location) <= radius);
      const populationInRadius = MOCK_POPULATION_DATA.filter(p => getDistance(analysisCenter, p.location) <= radius);
      
      const averageDensity = populationInRadius.length > 0 
        ? populationInRadius.reduce((acc, p) => acc + p.density, 0) / populationInRadius.length
        : 0;

      const result = await analyzeBusinessOpportunities({
        center: analysisCenter,
        radius,
        businessType,
        existingBusinesses: businessesInRadius,
        populationDensity: averageDensity,
      });
      setAnalysisResult(result);
    } catch (err) {
      setError('Failed to get analysis. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [analysisCenter, radius, businessType]);

  return (
    <div className="relative h-screen w-screen bg-gray-900 text-gray-200 font-sans overflow-hidden">
      <MapView
          initialCenter={initialCenter}
          analysisCenter={analysisCenter}
          setAnalysisCenter={setAnalysisCenter}
          radius={radius}
        />
      <Sidebar
        radius={radius}
        setRadius={setRadius}
        businessType={businessType}
        setBusinessType={setBusinessType}
        onAnalyze={handleAnalysis}
        isLoading={loading}
        analysisCenter={analysisCenter}
      />
      
      {loading && (
        <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-40" aria-live="polite" aria-busy="true">
          <div className="bg-gray-800 rounded-lg p-8 shadow-2xl flex flex-col items-center">
            <LoadingIcon className="h-12 w-12 text-indigo-400 animate-spin" />
            <p className="mt-4 text-lg text-gray-300">Analyzing the area...</p>
            <p className="text-sm text-gray-500">This may take a moment.</p>
          </div>
        </div>
      )}

      {!loading && (error || analysisResult) && (
          <div className="absolute bottom-4 left-4 right-4 md:left-[26rem] z-20">
              <SuggestionsPanel result={analysisResult} error={error} />
          </div>
      )}
    </div>
  );
}