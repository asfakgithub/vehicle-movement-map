import React, { useState } from "react";
import MapView from "./components/MapView/MapView";
import Controls from "./components/Control/Controls";
import "./App.css";

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [restartSignal, setRestartSignal] = useState(0); // for resetting MapView

  // Restart handler
  const handleRestart = () => {
    setIsPlaying(false);          // Stop simulation
    setRestartSignal((prev) => prev + 1); // Trigger MapView reset
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🚗 Vehicle Movement on Map</h1>
        <p>Simulating live GPS movement using dummy route data</p>
      </header>

      <Controls
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        onRestart={handleRestart}
      />

      <MapView isPlaying={isPlaying} restartSignal={restartSignal} />

      <footer className="app-footer">
        <p>Frontend Assignment • React + Leaflet • © 2025</p>
      </footer>
    </div>
  );
}

export default App;
