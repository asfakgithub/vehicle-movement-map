import React from "react";
import "./Controls.css";

const Controls = ({ isPlaying, setIsPlaying, onRestart }) => {
  return (
    <div className="controls-container">
      {/* Play Button */}
      <button
        className="play-btn"
        onClick={() => setIsPlaying(true)}
        disabled={isPlaying}
      >
        ▶️ Play
      </button>

      {/* Pause Button */}
      <button
        className="pause-btn"
        onClick={() => setIsPlaying(false)}
        disabled={!isPlaying}
      >
        ⏸ Pause
      </button>

      {/* Restart Button */}
      <button className="restart-btn" onClick={onRestart}>
        🔁 Restart
      </button>
    </div>
  );
};

export default Controls;
