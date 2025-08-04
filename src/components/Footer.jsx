import React from "react";

function Footer({
  onSpin,
  isSpinning,
  deposit,
  bet,
  lastWin,
  isAutoplaying,
  autoplayCount,
  isTurbo,
  onIncreaseBet,
  onDecreaseBet,
  onToggleAutoplay,
  onToggleTurbo,
  isBonusActive,
}) {
  return (
    <footer className="w-full max-w-5xl flex items-center justify-between bg-black bg-opacity-50 p-4 rounded-lg text-white">
      {/* Left Section: Deposit and Win */}
      <div className="flex items-center space-x-8">
        <div className="flex flex-col">
          <span className="font-semibold text-red-500">Deposit</span>
          <span className="text-lg text-red-500">{deposit}</span>
        </div>
        <div className="flex flex-col">
          <span className="font-semibold">Last Win</span>
          <span className="text-lg">
            {lastWin === null ? "-" : `${lastWin}`}
          </span>
        </div>
      </div>

      {/* Center Section: Bet Controls */}
      <div className="flex items-center justify-center space-x-4 flex-grow">
        <button
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
          onClick={onDecreaseBet}
          disabled={isAutoplaying || isBonusActive}
        >
          -
        </button>
        <div className="flex flex-col items-center">
          <span className="font-semibold text-red-500">Bet</span>
          <span className="text-lg font-bold text-red-500">{bet}</span>
        </div>
        <button
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded"
          onClick={onIncreaseBet}
          disabled={isAutoplaying || isBonusActive}
        >
          +
        </button>
      </div>

      {/* Right Section: Game Controls */}
      <div className="flex items-center space-x-2">
        <button
          className={`px-4 py-2 rounded font-bold ${
            isTurbo
              ? "bg-yellow-400 text-black"
              : "bg-gray-600 hover:bg-gray-700"
          }`}
          onClick={onToggleTurbo}
          disabled={isAutoplaying || isBonusActive}
        >
          Turbo
        </button>
        <button
          className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded font-bold disabled:bg-gray-500"
          onClick={onToggleAutoplay}
          disabled={isBonusActive}
        >
          {isAutoplaying ? `Stop (${autoplayCount})` : "Autoplay"}
        </button>
        <button
          className="bg-green-600 hover:bg-green-700 px-6 py-2 rounded font-bold disabled:bg-gray-500"
          onClick={onSpin}
          disabled={isSpinning || isAutoplaying || isBonusActive}
        >
          {isSpinning ? "Spinning..." : "Spin"}
        </button>
      </div>
    </footer>
  );
}

export default Footer;
