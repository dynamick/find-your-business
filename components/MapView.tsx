import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Circle, useMap, useMapEvents, ZoomControl } from 'react-leaflet';
import L from 'leaflet';
import { Coordinates } from '../types';
import { MOCK_BUSINESSES, MOCK_POPULATION_DATA } from '../constants';
import { createBusinessIcon, createPinIcon } from './map/mapIcons';

interface MapViewProps {
  initialCenter: Coordinates;
  analysisCenter: Coordinates | null;
  setAnalysisCenter: (coords: Coordinates) => void;
  radius: number; // in km
}

// Component to handle map clicks for setting the analysis center
const MapClickHandler: React.FC<{ setAnalysisCenter: (coords: Coordinates) => void }> = ({ setAnalysisCenter }) => {
  useMapEvents({
    click(e) {
      setAnalysisCenter(e.latlng);
    },
  });
  return null;
};

// Component to smoothly pan the map to the new analysis center
const PanToCenter: React.FC<{ center: Coordinates | null }> = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo([center.lat, center.lng], map.getZoom());
    }
  }, [center, map]);
  return null;
};

const getDensityColor = (density: number) => {
  if (density > 10000) return 'rgba(239, 68, 68, 0.5)'; // red-500
  if (density > 7000) return 'rgba(249, 115, 22, 0.4)'; // orange-500
  if (density > 4000) return 'rgba(234, 179, 8, 0.3)'; // yellow-500
  if (density > 1000) return 'rgba(34, 197, 94, 0.2)'; // green-500
  return 'rgba(59, 130, 246, 0.1)'; // blue-500
};

export const MapView: React.FC<MapViewProps> = ({ initialCenter, analysisCenter, setAnalysisCenter, radius }) => {
  const pinIcon = createPinIcon();

  return (
    <div className="flex-grow w-full h-full bg-gray-700 relative cursor-pointer overflow-hidden">
        <MapContainer 
            center={[initialCenter.lat, initialCenter.lng]} 
            zoom={13} 
            scrollWheelZoom={true} 
            style={{ height: '100%', width: '100%', backgroundColor: '#1f2937' }}
            zoomControl={false}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            <ZoomControl position="topright" />

            <MapClickHandler setAnalysisCenter={setAnalysisCenter} />
            <PanToCenter center={analysisCenter} />
            
            {/* Heatmap simulation */}
            {MOCK_POPULATION_DATA.map((point, i) => (
                <Circle
                    key={`heat-${i}`}
                    center={[point.location.lat, point.location.lng]}
                    radius={150} // radius in meters
                    pathOptions={{
                        color: getDensityColor(point.density),
                        fillColor: getDensityColor(point.density),
                        fillOpacity: 0.5,
                        weight: 0, // no border
                    }}
                />
            ))}
            
            {/* Existing Businesses */}
            {MOCK_BUSINESSES.map(business => (
                <Marker 
                    key={business.id}
                    position={[business.location.lat, business.location.lng]}
                    icon={createBusinessIcon(business.type)}
                />
            ))}

            {/* Analysis Center and Radius */}
            {analysisCenter && (
                <>
                    <Marker 
                        position={[analysisCenter.lat, analysisCenter.lng]}
                        icon={pinIcon}
                    />
                    <Circle
                        center={[analysisCenter.lat, analysisCenter.lng]}
                        radius={radius * 1000} // Convert km to meters
                        pathOptions={{ 
                            color: '#6366f1', // indigo-500
                            fillColor: '#818cf8', // indigo-400
                            fillOpacity: 0.15 
                        }}
                    />
                </>
            )}
        </MapContainer>
    </div>
  );
};