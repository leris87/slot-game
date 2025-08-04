import React, { useState, useEffect } from "react";
import Symbol from "./Symbol";
import { SYMBOLS as allSymbols } from "../gameLogic";
import WinAnimation from "./WinAnimation";

const SYMBOLS = Object.values(allSymbols);

function Reels({
  reels,
  isSpinning,
  stoppingReels,
  isTurbo,
  winningLines,
  winAnimation,
}) {
  const [displayReels, setDisplayReels] = useState(reels);

  useEffect(() => {
    setDisplayReels(reels);
  }, [reels]);

  useEffect(() => {
    if (isSpinning) {
      const interval = setInterval(
        () => {
          setDisplayReels((prevReels) =>
            prevReels.map((reel, reelIndex) =>
              stoppingReels[reelIndex]
                ? reel // Keep the reel as is if it's stopped
                : reel.map(
                    () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
                  )
            )
          );
        },
        isTurbo ? 50 : 100
      );

      return () => clearInterval(interval);
    }
  }, [isSpinning, stoppingReels, isTurbo]);

  if (!displayReels || displayReels.length === 0) {
    return null;
  }

  return (
    <div className="relative flex justify-center space-x-4 mb-6">
      {winAnimation && <WinAnimation winAmount={winAnimation} />}
      {/* Winning Line Canvas */}
      <svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        style={{ zIndex: 10 }}
      >
        {winningLines.map((win, index) => {
          const points = win.line
            .map((rowIndex, reelIndex) => {
              const x = reelIndex * 80 + 40; // 80px per reel (64w+16gap), 40 is half
              const y = rowIndex * 72 + 38; // 72px per symbol (64h+8gap), 38 is half
              return `${x},${y}`;
            })
            .join(" ");

          return (
            <polyline
              key={index}
              points={points}
              fill="none"
              stroke="yellow"
              strokeWidth="5"
              strokeDasharray="10, 5"
            />
          );
        })}
      </svg>

      {displayReels.map((reel, reelIndex) => (
        <div
          key={reelIndex}
          className="flex flex-col space-y-2 bg-black bg-opacity-50 p-2 rounded-lg"
        >
          {reel.map((symbol, rowIndex) => (
            <div
              key={rowIndex}
              className="w-16 h-16 bg-gray-800 rounded-md flex items-center justify-center text-white text-xl font-bold select-none"
            >
              <Symbol name={symbol} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Reels;
