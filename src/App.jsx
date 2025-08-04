import React, { useState } from "react";
import GameContainer from "./components/GameContainer";
import MainMenu from "./components/MainMenu";

function App() {
  const [showGame, setShowGame] = useState(false);

  const handlePlay = () => {
    setShowGame(true);
  };

  const handleBackToMenu = () => {
    setShowGame(false);
  };

  return showGame ? (
    <GameContainer onBack={handleBackToMenu} />
  ) : (
    <MainMenu onPlay={handlePlay} />
  );
}

export default App;
