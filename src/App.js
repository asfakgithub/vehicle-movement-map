import React, { useState } from "react";
import MapView from "./components/MapView/MapView";
import Controls from "./components/Controls";
import "./App.css";

function App() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="App">
      <header className="app-header">
        <h1>🚗 Vehicle Movement on Map</h1>
        <p>Simulating live GPS movement using dummy route data</p>
      </header>

      <Controls isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
      <MapView isPlaying={isPlaying} />
    </div>
  );
}

export default App;
