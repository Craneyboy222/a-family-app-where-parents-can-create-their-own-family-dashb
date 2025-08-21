import React, { useEffect } from 'react';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 8 }) => {
  useEffect(() => {
    // Initialize map
    const map = new google.maps.Map(document.getElementById('map') as HTMLElement, {
      center: { lat: latitude, lng: longitude },
      zoom,
    });
    new google.maps.Marker({ position: { lat: latitude, lng: longitude }, map });
  }, [latitude, longitude, zoom]);

  return <div id="map" style={{ width: '100%', height: '300px' }} aria-label="Map location"></div>;
};

export default Map;
