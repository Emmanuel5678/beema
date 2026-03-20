// components/ToggleButton.js
import React from "react";

export default function ToggleButton({ showAll, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
    >
      {showAll ? "Show Recent Posts (3)" : "Show All Posts"}
    </button>
  );
}
