import React from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "400px",
};

const MapView = ({ signals }) => {
  return (
    <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={{ lat: 17.385, lng: 78.4867 }}
        zoom={12}
      >
        {signals.map((signal) => (
          <Marker
            key={signal.id}
            position={{
              lat: signal.latitude,
              lng: signal.longitude,
            }}
          />
        ))}
      </GoogleMap>
    </LoadScript>
  );
};

export default MapView;