import React from "react";
import MapboxMapView from "./MapboxMapView";

const MapView = ({ signals, onSignalClick }) => {
  return (
    <div>
      {/* Map Display - Mapbox Only */}
      <MapboxMapView 
        signals={signals} 
        onSignalClick={onSignalClick}
      />
    </div>
  );
};

export default MapView;