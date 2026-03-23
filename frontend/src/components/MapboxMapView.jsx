import React, { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import MapboxGeocoder from "@mapbox/mapbox-gl-geocoder";
import "@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css";

// Set your Mapbox access token from environment variable
mapboxgl.accessToken = process.env.VITE_MAPBOX_ACCESS_TOKEN || 'pk.eyJ1IjoibmlzaGl0aDI1NiIsImEiOiJjbW4yemR1eW4xMXZpMnJzMjc3MjliNGMxIn0.SGuh-GRr9JtiHm7G-m1DnQ';

const MapboxMapView = ({ signals, onSignalClick }) => {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    // Initialize map
    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [78.4867, 17.385], // Hyderabad coordinates
      zoom: 12
    });

    // Add geocoder control
    const geocoder = new MapboxGeocoder({
      accessToken: mapboxgl.accessToken,
      mapboxgl: mapboxgl,
      placeholder: 'Search for a location...'
    });

    mapRef.current.addControl(geocoder);

    // Add navigation controls
    mapRef.current.addControl(new mapboxgl.NavigationControl());

    // Handle map load
    mapRef.current.on('load', () => {
      setMapLoaded(true);
      
      // Add traffic signals as markers
      addSignalMarkers();
    });

    // Cleanup on unmount
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
      }
    };
  }, []);

  useEffect(() => {
    if (mapLoaded && mapRef.current) {
      addSignalMarkers();
    }
  }, [signals, mapLoaded]);

  const addSignalMarkers = () => {
    // Remove existing markers
    if (mapRef.current.getSource('signals')) {
      mapRef.current.removeLayer('signals');
      mapRef.current.removeSource('signals');
    }

    // Add new signal data
    mapRef.current.addSource('signals', {
      type: 'geojson',
      data: {
        type: 'FeatureCollection',
        features: signals.map(signal => ({
          type: 'Feature',
          geometry: {
            type: 'Point',
            coordinates: [signal.longitude, signal.latitude]
          },
          properties: {
            id: signal.id,
            name: signal.locationName || `Signal ${signal.id}`,
            status: signal.currentStatus || 'unknown'
          }
        }))
      }
    });

    // Add signal markers layer
    mapRef.current.addLayer({
      id: 'signals',
      type: 'circle',
      source: 'signals',
      paint: {
        'circle-radius': 8,
        'circle-color': [
          'case',
          ['==', ['get', 'status'], 'green'],
          '#4CAF50',
          ['==', ['get', 'status'], 'yellow'],
          '#FFC107',
          ['==', ['get', 'status'], 'red'],
          '#F44336',
          '#9E9E9E'
        ],
        'circle-stroke-width': 2,
        'circle-stroke-color': '#ffffff'
      }
    });

    // Add click event for signals
    mapRef.current.on('click', 'signals', (e) => {
      const signalId = e.features[0].properties.id;
      const coordinates = e.features[0].geometry.coordinates.slice();
      const signalData = signals.find(s => s.id === signalId);

      if (onSignalClick) {
        onSignalClick(signalData);
      }

      // Create popup
      new mapboxgl.Popup()
        .setLngLat(coordinates)
        .setHTML(`
          <div>
            <h4>${signalData.locationName || `Signal ${signalId}`}</h4>
            <p>Status: ${signalData.currentStatus || 'Unknown'}</p>
            <p>Location: ${signalData.latitude.toFixed(4)}, ${signalData.longitude.toFixed(4)}</p>
          </div>
        `)
        .addTo(mapRef.current);
    });

    // Change cursor on hover
    mapRef.current.on('mouseenter', 'signals', () => {
      mapRef.current.getCanvas().style.cursor = 'pointer';
    });

    mapRef.current.on('mouseleave', 'signals', () => {
      mapRef.current.getCanvas().style.cursor = '';
    });
  };

  const flyToLocation = (latitude, longitude, zoom = 15) => {
    if (mapRef.current) {
      mapRef.current.flyTo({
        center: [longitude, latitude],
        zoom: zoom,
        speed: 0.8,
        curve: 1.4
      });
    }
  };

  return (
    <div style={{ width: '100%', height: '400px', position: 'relative' }}>
      <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />
      
      {/* Map controls overlay */}
      <div style={{
        position: 'absolute',
        top: '10px',
        right: '10px',
        zIndex: 1,
        background: 'white',
        padding: '10px',
        borderRadius: '4px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: '12px', color: '#666', marginBottom: '5px' }}>
          Signal Status Legend:
        </div>
        <div style={{ display: 'flex', gap: '10px', fontSize: '12px' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4CAF50', display: 'inline-block' }}></span>
            Green
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#FFC107', display: 'inline-block' }}></span>
            Yellow
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#F44336', display: 'inline-block' }}></span>
            Red
          </span>
        </div>
      </div>
    </div>
  );
};

export default MapboxMapView;