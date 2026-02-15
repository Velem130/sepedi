import React, { useState } from "react";
import SesothoFlashcards from "./SesothoFlashcards";
import SesothoFlashcards2 from "./SesothoFlashcards2";

function App() {
  const [showOriginal, setShowOriginal] = useState(true);

  return (
    <div>
      {/* Optional toggle button to switch between flashcard sets */}
      <div className="fixed top-4 right-4 z-10">
        <button
          onClick={() => setShowOriginal(!showOriginal)}
          className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded-lg shadow-lg"
        >
          Switch to {showOriginal ? 'Set 2' : 'Set 1'}
        </button>
      </div>
      
      {showOriginal ? <SesothoFlashcards /> : <SesothoFlashcards2 />}
    </div>
  );
}

export default App;