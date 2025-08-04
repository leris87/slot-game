export const SYMBOLS = {
  ANKH: "ankh",
  GEM: "gem", // This will be our WILD symbol
  FEATHER: "feather",
  YIN_YANG: "yin_yang", // This will be our SCATTER symbol
  ANCHOR: "anchor",
  YEN_SIGN: "yen_sign",
};

export const PAYLINES = [
  // Straight lines
  [1, 1, 1, 1, 1], // Middle row
  [0, 0, 0, 0, 0], // Top row
  [2, 2, 2, 2, 2], // Bottom row
  // V-shapes
  [0, 1, 2, 1, 0], // V
  [2, 1, 0, 1, 2], // Inverted V
];

// Payouts are multipliers of the bet amount
export const PAYOUT_TABLE = {
  [SYMBOLS.ANKH]: { 3: 50, 4: 150, 5: 500 },
  [SYMBOLS.FEATHER]: { 3: 20, 4: 80, 5: 200 },
  [SYMBOLS.ANCHOR]: { 3: 10, 4: 40, 5: 100 },
  [SYMBOLS.YEN_SIGN]: { 3: 5, 4: 20, 5: 50 },
  // Scatter wins are typically multiplied by the total bet, not the line bet
  [SYMBOLS.YIN_YANG]: { 3: 2, 4: 10, 5: 50 },
};

export const WILD_SYMBOL = SYMBOLS.GEM;
export const SCATTER_SYMBOL = SYMBOLS.YIN_YANG;

export const BONUS_TRIGGER_COUNT = 3;
export const FREE_SPINS_AWARDED = 10;
export const BONUS_WIN_MULTIPLIER = 3;

export const calculateWinnings = (reels, bet) => {
  let totalWinnings = 0;
  const winningLines = [];

  // Check for payline wins
  for (const line of PAYLINES) {
    const lineSymbols = line.map((row, reelIndex) => reels[reelIndex][row]);
    let matchSymbol = lineSymbols[0];
    let matchCount = 1;

    // Handle wild symbol at the start of the line
    if (matchSymbol === WILD_SYMBOL && lineSymbols.length > 1) {
      matchSymbol = lineSymbols[1];
    }

    for (let i = 1; i < lineSymbols.length; i++) {
      if (lineSymbols[i] === matchSymbol || lineSymbols[i] === WILD_SYMBOL) {
        matchCount++;
      } else {
        break;
      }
    }

    if (PAYOUT_TABLE[matchSymbol] && PAYOUT_TABLE[matchSymbol][matchCount]) {
      const lineWin = PAYOUT_TABLE[matchSymbol][matchCount] * bet;
      totalWinnings += lineWin;
      winningLines.push({ line, matchCount, lineWin });
    }
  }

  // Check for scatter wins
  const scatterCount = reels
    .flat()
    .filter((symbol) => symbol === SCATTER_SYMBOL).length;
  if (
    PAYOUT_TABLE[SCATTER_SYMBOL] &&
    PAYOUT_TABLE[SCATTER_SYMBOL][scatterCount]
  ) {
    const scatterWin = PAYOUT_TABLE[SCATTER_SYMBOL][scatterCount] * bet;
    totalWinnings += scatterWin;
    // We can add more info to winningLines for scatters if needed
  }

  return { totalWinnings, winningLines };
};
