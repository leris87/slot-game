import React from "react";
import { Button } from "flowbite-react";

function MainMenu({ onPlay }) {
  const menuStyle = {
    backgroundImage:
      'url("https://cdn.pixabay.com/photo/2017/01/20/00/30/egypt-1990346_1280.jpg")',
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    padding: "2rem",
  };

  return (
    <div style={menuStyle}>
      <h1 className="text-6xl font-bold text-center text-white drop-shadow-lg mb-8">
        Egyptian Treasures
      </h1>
      <Button color="success" size="xl" onClick={onPlay}>
        Play Game
      </Button>
    </div>
  );
}

export default MainMenu;
