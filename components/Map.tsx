import React, { useEffect, useRef } from 'react';
import { Location } from '../types';

declare global {
  interface Window {
    L: any;
  }
}

interface MapProps {
  location: Location | null;
}

const Map: React.FC<MapProps> = ({ location }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);

  useEffect(() => {
    // Check if Leaflet is loaded
    if (!window.L || !mapContainerRef.current) return;

    if (!mapRef.current) {
      // Initialize Map
      const defaultLat = -26.2041; // Johannesburg default
      const defaultLng = 28.0473;
      
      mapRef.current = window.L.map(mapContainerRef.current).setView([defaultLat, defaultLng], 13);

      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(mapRef.current);
    }

    // Update marker
    if (location && mapRef.current) {
      const { lat, lng } = location;
      
      if (!markerRef.current) {
        // Create pulsing icon for user
        const pulseIcon = window.L.divIcon({
            className: 'css-icon',
            html: '<div style="background-color: #FF5F15; width: 15px; height: 15px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 10px #FF5F15;"></div>',
            iconSize: [20, 20]
        });
        markerRef.current = window.L.marker([lat, lng], { icon: pulseIcon }).addTo(mapRef.current);
      } else {
        markerRef.current.setLatLng([lat, lng]);
      }
      
      mapRef.current.setView([lat, lng], 15);
    }

    // Cleanup
    return () => {
      // We generally keep the map instance alive in this SPA context 
      // or destroy it if the component unmounts for good.
      // mapRef.current?.remove();
    };
  }, [location]);

  return <div ref={mapContainerRef} className="w-full h-full bg-slate-800" />;
};

export default Map;