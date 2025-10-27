import React from "react";
// import "./Controls.css";

const Controls = ({ isPlaying, setIsPlaying }) => {
  return (
    <div className="controls-container">
      <button className="control-btn" onClick={() => setIsPlaying(!isPlaying)}>
        {isPlaying ? "⏸ Pause" : "▶️ Play"}
      </button>
    </div>
  );
};

export default Controls;
