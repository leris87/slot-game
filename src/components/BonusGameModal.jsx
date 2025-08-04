import React, { useState, useEffect } from "react";
import { Button } from "flowbite-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGem, faCoins, faHammer } from "@fortawesome/free-solid-svg-icons";
import soundService from "../soundService";

const SYMBOLS = [
  { name: "diamond", icon: faGem, value: 5 },
  { name: "gold", icon: faCoins, value: 3 },
  { name: "hammer", icon: faHammer, value: 1 },
];

function BonusGameModal({ onCollect, bet }) {
  const [grid, setGrid] = useState([]);
  const [revealed, setRevealed] = useState([]);
  const [winnings, setWinnings] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [winningSymbol, setWinningSymbol] = useState(null);
  const [message, setMessage] = useState("Find two matching symbols to win!");

  useEffect(() => {
    const newGrid = Array.from({ length: 9 }, () => {
      return SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
    });
    setGrid(newGrid);
  }, []);

  const handleSquareClick = (index) => {
    if (revealed.includes(index) || gameOver) return;

    soundService.play("click");
    const newRevealed = [...revealed, index];
    setRevealed(newRevealed);

    if (newRevealed.length === 2) {
      const firstSymbol = grid[newRevealed[0]];
      const secondSymbol = grid[newRevealed[1]];
      if (firstSymbol.name === secondSymbol.name) {
        setWinningSymbol(firstSymbol);
        const newWinnings = firstSymbol.value * bet;
        setWinnings(newWinnings);
        setMessage(
          `Match! You won ${newWinnings}. Find another ${firstSymbol.name} to multiply!`
        );
        soundService.play("win");
      } else {
        setMessage("No match! You lose.");
        setGameOver(true);
      }
    } else if (newRevealed.length > 2) {
      const currentSymbol = grid[index];
      if (winningSymbol && currentSymbol.name === winningSymbol.name) {
        const newWinnings = winnings + winningSymbol.value * bet;
        setWinnings(newWinnings);
        setMessage(`Another match! You won ${newWinnings}. Keep going!`);
        soundService.play("win");
      } else {
        setMessage(`No match! Game over. You collected ${winnings}.`);
        setGameOver(true);
      }
    }

    if (newRevealed.length === 9 && !gameOver) {
      setMessage(`You cleared the board! You won ${winnings}!`);
      setGameOver(true);
    }
  };

  const bonusStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 100,
    color: "white",
  };

  return (
    <div style={bonusStyle}>
      <h2 className="text-5xl font-bold mb-4">High-Stakes Matching</h2>
      <p className="text-xl mb-8">{message}</p>
      <div className="grid grid-cols-3 gap-4 mb-8">
        {grid.map((symbol, index) => (
          <button
            key={index}
            className="bg-purple-600 hover:bg-purple-700 p-8 rounded-lg disabled:bg-gray-500"
            onClick={() => handleSquareClick(index)}
            disabled={revealed.includes(index) || gameOver}
          >
            {revealed.includes(index) ? (
              <FontAwesomeIcon icon={symbol.icon} size="4x" />
            ) : (
              "?"
            )}
          </button>
        ))}
      </div>
      {gameOver && (
        <Button color="success" size="lg" onClick={() => onCollect(winnings)}>
          Collect Winnings
        </Button>
      )}
    </div>
  );
}

export default BonusGameModal;
