import React, { useState, useEffect } from "react";
import { Button, Tooltip } from "flowbite-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faVolumeUp,
  faVolumeMute,
} from "@fortawesome/free-solid-svg-icons";
import Header from "./Header";
import Reels from "./Reels";
import Footer from "./Footer";
import BonusGameModal from "./BonusGameModal";
import {
  SYMBOLS as allSymbols,
  calculateWinnings,
  BONUS_TRIGGER_COUNT,
} from "../gameLogic";
import soundService from "../soundService";

const SYMBOLS = Object.values(allSymbols);
const NUM_REELS = 5;
const NUM_ROWS = 3;

// Function to generate a random 2D array of symbols
const generateRandomReels = () => {
  return Array.from({ length: NUM_REELS }, () =>
    Array.from(
      { length: NUM_ROWS },
      () => SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
    )
  );
};

const egyptianBackgroundStyle = {
  backgroundImage:
    'url("https://cdn.pixabay.com/photo/2017/01/20/00/30/egypt-1990346_1280.jpg")',
  backgroundSize: "cover",
  backgroundPosition: "center",
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-start",
  padding: "2rem",
  color: "white",
};

function GameContainer({ children, onBack }) {
  const [reels, setReels] = useState([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [stoppingReels, setStoppingReels] = useState(
    Array(NUM_REELS).fill(false)
  );
  const [credits, setCredits] = useState(1000);
  const [bet, setBet] = useState(10);
  const [lastWin, setLastWin] = useState(null);
  const [isAutoplaying, setIsAutoplaying] = useState(false);
  const [autoplayCount, setAutoplayCount] = useState(0);
  const [isTurbo, setIsTurbo] = useState(false);
  const [winningLines, setWinningLines] = useState([]);
  const [soundOn, setSoundOn] = useState(!soundService.isMuted());
  const [isBonusActive, setIsBonusActive] = useState(false);
  const [wasAutoplaying, setWasAutoplaying] = useState(false);

  const MIN_BET = 10;

  useEffect(() => {
    // Initialize reels on component mount
    setReels(generateRandomReels());
    soundService.play("background");
  }, []);

  useEffect(() => {
    if (isAutoplaying && autoplayCount > 0 && !isSpinning) {
      // Add a delay before the next automatic spin if there was a win
      if (lastWin > 0) {
        setTimeout(() => {
          handleSpin();
        }, 2000); // 2 second delay to show winnings
      } else {
        handleSpin();
      }
    } else if (isAutoplaying && autoplayCount === 0 && !isSpinning) {
      setIsAutoplaying(false); // Stop autoplay when count reaches 0
    }
  }, [isAutoplaying, autoplayCount, isSpinning, lastWin]);

  const handleSpin = () => {
    if (credits < bet) {
      alert("Insufficient credits!");
      return;
    }

    // Don't charge for free spins
    if (!isBonusActive) {
      setCredits((prevCredits) => prevCredits - bet);
    }

    soundService.play("spin");
    setWinningLines([]); // Clear previous winning lines
    setIsSpinning(true);
    setStoppingReels(Array(NUM_REELS).fill(false)); // Reset stopping state

    const newReels = generateRandomReels();

    // Sequentially stop reels
    for (let i = 0; i < NUM_REELS; i++) {
      setTimeout(() => {
        setStoppingReels((prev) => {
          const newStopping = [...prev];
          newStopping[i] = true;
          return newStopping;
        });

        // When the last reel stops, end the spin
        if (i === NUM_REELS - 1) {
          let { totalWinnings, winningLines } = calculateWinnings(
            newReels,
            bet
          );

          if (isBonusActive && totalWinnings > 0) {
            totalWinnings *= 3; // Apply 3x multiplier
          }

          if (totalWinnings > 0) {
            soundService.play("win");
            setCredits((prevCredits) => prevCredits + totalWinnings);
            setLastWin(totalWinnings);
            setWinningLines(winningLines);
          } else {
            setLastWin(0);
          }

          // Check for bonus trigger
          const scatterCount = newReels
            .flat()
            .filter((symbol) => symbol === allSymbols.YIN_YANG).length;

          if (scatterCount >= BONUS_TRIGGER_COUNT && !isBonusActive) {
            soundService.stop("background");
            soundService.play("bonus_background");
            setIsBonusActive(true);
            if (isAutoplaying) {
              setWasAutoplaying(true);
              setIsAutoplaying(false); // Pause autoplay for bonus
            }
          }

          if (isAutoplaying && !isBonusActive) {
            setAutoplayCount((prevCount) => prevCount - 1);
          }

          setIsSpinning(false);
          setReels(newReels); // Set final reel configuration
        }
      }, i * (isTurbo ? 100 : 500)); // Stagger the stop time for each reel
    }
  };

  const handleCollectBonus = (bonusWin) => {
    soundService.stop("bonus_background");
    soundService.play("background");
    setCredits((prev) => prev + bonusWin);
    setLastWin((prev) => prev + bonusWin);
    setIsBonusActive(false);
    if (wasAutoplaying) {
      setIsAutoplaying(true);
      setWasAutoplaying(false);
    }
  };

  const toggleAutoplay = () => {
    if (isAutoplaying) {
      setIsAutoplaying(false);
      setAutoplayCount(0);
    } else {
      setIsAutoplaying(true);
      setAutoplayCount(10); // Default to 10 spins
    }
    soundService.play("click");
  };

  const toggleTurbo = () => {
    soundService.play("click");
    setIsTurbo((prev) => !prev);
  };

  const increaseBet = () => {
    soundService.play("click");
    setBet((prevBet) => {
      const newBet = prevBet + 10;
      return newBet > credits ? prevBet : newBet;
    });
  };

  const decreaseBet = () => {
    soundService.play("click");
    setBet((prevBet) => {
      const newBet = prevBet - 10;
      return newBet < MIN_BET ? MIN_BET : newBet;
    });
  };

  const toggleSound = () => {
    soundService.toggleMute();
    setSoundOn(!soundService.isMuted());
  };

  return (
    <div style={egyptianBackgroundStyle}>
      <Header soundOn={soundOn} toggleSound={toggleSound} onBack={onBack} />

      {/* Main content */}
      <main className="flex-grow w-full max-w-5xl flex flex-col items-center">
        <Reels
          reels={reels}
          isSpinning={isSpinning}
          stoppingReels={stoppingReels}
          isTurbo={isTurbo}
          winningLines={winningLines}
        />
        <Footer
          onSpin={handleSpin}
          isSpinning={isSpinning}
          credits={credits}
          bet={bet}
          lastWin={lastWin}
          isAutoplaying={isAutoplaying}
          autoplayCount={autoplayCount}
          isTurbo={isTurbo}
          onIncreaseBet={increaseBet}
          onDecreaseBet={decreaseBet}
          onToggleAutoplay={toggleAutoplay}
          onToggleTurbo={toggleTurbo}
          isBonusActive={isBonusActive}
        />
        {isBonusActive && (
          <BonusGameModal onCollect={handleCollectBonus} bet={bet} />
        )}
      </main>
    </div>
  );
}

export default GameContainer;
