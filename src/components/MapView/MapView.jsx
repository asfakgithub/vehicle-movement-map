import React, { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "./MapView.css";

// Vehicle Icon
const vehicleIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

// Endpoint Icon
const endIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/1483/1483336.png", // flag icon
  iconSize: [35, 35],
  iconAnchor: [17, 35],
});

const MapView = ({ isPlaying, restartSignal }) => {
  const [route, setRoute] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const intervalRef = useRef(null);

  // Fetch dummy route
  useEffect(() => {
    fetch("/dummy-route.json")
      .then((res) => res.json())
      .then((data) => setRoute(data))
      .catch((err) => console.error("Error loading route:", err));
  }, []);

  // Simulate movement
  useEffect(() => {
    if (isPlaying && route.length > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => {
          if (prev < route.length - 1) return prev + 1;
          clearInterval(intervalRef.current);
          return prev;
        });
      }, 2000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying, route]);

  // Handle restart
  useEffect(() => {
    if (restartSignal > 0) {
      setCurrentIndex(0);
    }
  }, [restartSignal]);

  if (route.length === 0) return <p>Loading map...</p>;

  const position = [route[currentIndex].latitude, route[currentIndex].longitude];
  const endPosition = [
    route[route.length - 1].latitude,
    route[route.length - 1].longitude,
  ];
  const traveledPath = route.slice(0, currentIndex + 1).map((p) => [p.latitude, p.longitude]);

  
  return (
  <div style={{ position: "relative", width: "100%", height: "80vh" }}>
    {/*  Top-Right Status */}
    <div className="status-box">
      <div className="status-item">
        <span className="label">Point:</span>
        <span className="value">
          {currentIndex + 1} / {route.length}
        </span>
      </div>
      <div className="status-item">
        <span className="label">Latitude:</span>
        <span className="value">{position[0].toFixed(5)}</span>
      </div>
      <div className="status-item">
        <span className="label">Longitude:</span>
        <span className="value">{position[1].toFixed(5)}</span>
      </div>
    </div>

    <MapContainer center={position} zoom={16} style={{ width: "100%", height: "100%" }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      <Polyline positions={traveledPath} color="blue" />

      <Marker position={position} icon={vehicleIcon}>
        <Popup>
          <strong>Current Position</strong>
          <br />
          Lat: {position[0].toFixed(6)} <br />
          Lng: {position[1].toFixed(6)} <br />
          Time: {new Date(route[currentIndex].timestamp).toLocaleTimeString()}
        </Popup>
      </Marker>

      {/* End Point Marker */}
      <Marker position={endPosition} icon={endIcon}>
        <Popup>
          <strong>End Point</strong>
          <br />
          Lat: {endPosition[0].toFixed(6)} <br />
          Lng: {endPosition[1].toFixed(6)}
        </Popup>
      </Marker>
    </MapContainer>
  </div>
);

};

export default MapView;
