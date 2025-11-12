import React from 'react';
import { BUSINESS_TYPES } from '../constants';
import { BusinessType, Coordinates } from '../types';

interface SidebarProps {
  radius: number;
  setRadius: (value: number) => void;
  businessType: BusinessType;
  setBusinessType: (value: BusinessType) => void;
  onAnalyze: () => void;
  isLoading: boolean;
  analysisCenter: Coordinates | null;
}

export const Sidebar: React.FC<SidebarProps> = ({
  radius,
  setRadius,
  businessType,
  setBusinessType,
  onAnalyze,
  isLoading,
  analysisCenter
}) => {
  return (
    <aside className="absolute z-30 top-4 left-4 right-4 md:right-auto md:bottom-4 md:w-96 bg-gray-800/80 backdrop-blur-sm rounded-lg p-6 flex flex-col shadow-lg overflow-y-auto max-h-[calc(100vh-5rem)] md:max-h-[calc(100vh-2rem)]">
      <div className="flex items-center mb-6">
        <svg xmlns="http://www.w.org/2000/svg" className="h-8 w-8 text-indigo-400 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
        </svg>
        <h1 className="text-2xl font-bold text-white">Urban Opportunity</h1>
      </div>
      <p className="text-gray-400 mb-8">Select an area on the map and set your filters to find new business opportunities.</p>
      
      <div className="space-y-6 flex-grow">
        <div>
          <label htmlFor="radius" className="block text-sm font-medium text-gray-300 mb-2">
            Analysis Radius: <span className="font-bold text-indigo-400">{radius} km</span>
          </label>
          <input
            id="radius"
            type="range"
            min="1"
            max="10"
            step="0.5"
            value={radius}
            onChange={(e) => setRadius(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer range-lg accent-indigo-500"
          />
        </div>

        <div>
          <label htmlFor="businessType" className="block text-sm font-medium text-gray-300 mb-2">
            Service / Shop Type
          </label>
          <select
            id="businessType"
            value={businessType}
            onChange={(e) => setBusinessType(e.target.value as BusinessType)}
            className="w-full bg-gray-700 border border-gray-600 text-white rounded-lg p-2.5 focus:ring-indigo-500 focus:border-indigo-500"
          >
            {BUSINESS_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>
        
        <div>
           <label className="block text-sm font-medium text-gray-300 mb-2">
            Analysis Center
          </label>
          <div className="bg-gray-700 border border-gray-600 rounded-lg p-2.5 text-gray-300 text-sm">
            {analysisCenter ? `Lat: ${analysisCenter.lat.toFixed(4)}, Lng: ${analysisCenter.lng.toFixed(4)}` : 'Click on the map'}
          </div>
        </div>
      </div>
      
      <div className="mt-8">
        <button
          onClick={onAnalyze}
          disabled={isLoading || !analysisCenter}
          className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-900 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </>
          ) : (
            'Analyze Area'
          )}
        </button>
      </div>
    </aside>
  );
};