import { MarketSignals } from "./marketSync";

export type TileType = "panic" | "fear" | "fomo" | "greed" | "stable" | "neutral";

export interface GameTile {
  id: string;
  type: TileType;
  reason: string;
  isCorrect?: boolean;
}

export interface GameGrid {
  tiles: GameTile[];
  instruction: string;
  metadata: {
    symbol: string;
    price: number;
    pctChange: number;
    sentiment: string;
  };
}

export function generateGameGrid(signals: MarketSignals, position: number = 0): GameGrid {
  const tiles: GameTile[] = [];
  const tileCount = 16;
  
  // Determine market conditions
  const isPanic = signals.pctChange <= -2 || signals.vixLevel > 25;
  const isFear = signals.pctChange < -0.5 && signals.pctChange > -2;
  const isFomo = signals.pctChange >= 1.2 && signals.socialScore > 60;
  const isGreed = signals.pctChange > 0.5 && signals.volumeChange > 80;
  const isStable = signals.volatility < 0.8 && signals.pctChange > -0.5 && signals.pctChange < 0.5;
  
  // Build weighted pool based on market conditions
  const pool: { type: TileType; weight: number; reason: string }[] = [
    { type: "stable", weight: isStable ? 8 : 3, reason: "Low volatility, stable path" },
    { type: "neutral", weight: 6, reason: "Neutral market conditions" },
  ];
  
  if (isPanic) {
    pool.push(
      { type: "panic", weight: 5, reason: `Market -${Math.abs(signals.pctChange).toFixed(1)}% in 5m. Heavy selling.` },
      { type: "fear", weight: 3, reason: "Fear setting in. Check fundamentals." }
    );
  }
  
  if (isFear) {
    pool.push(
      { type: "fear", weight: 4, reason: "Pullback detected. Is this opportunity?" },
      { type: "panic", weight: 2, reason: "Emotional selling pressure" }
    );
  }
  
  if (isFomo) {
    pool.push(
      { type: "fomo", weight: 5, reason: `Hype spike! +${signals.pctChange.toFixed(1)}%. Social vol high.` },
      { type: "greed", weight: 2, reason: "Quick gains tempting" }
    );
  }
  
  if (isGreed) {
    pool.push(
      { type: "greed", weight: 4, reason: "Momentum play. High risk reversal." },
      { type: "fomo", weight: 2, reason: "Everyone chasing this" }
    );
  }
  
  // Generate tiles using weighted random selection
  for (let i = 0; i < tileCount; i++) {
    const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
    let rand = Math.random() * totalWeight;
    
    for (const item of pool) {
      rand -= item.weight;
      if (rand <= 0) {
        tiles.push({
          id: `tile-${i}`,
          type: item.type,
          reason: item.reason
        });
        break;
      }
    }
  }
  
  // Shuffle tiles
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  
  // Determine instruction
  let instruction = "Make wise choices";
  if (isPanic) instruction = "🚨 PANIC ZONE: Avoid red tiles. Don't sell in fear!";
  else if (isFomo) instruction = "⚠️ HYPE ALERT: Yellow tiles are traps. Stay disciplined!";
  else if (isGreed) instruction = "💰 GREED TEST: Purple shortcuts are risky. Stick to green!";
  else if (isFear) instruction = "😰 FEAR TEST: Blue tiles are opportunities, not disasters.";
  else if (isStable) instruction = "✨ STABLE TIME: Green tiles are your friends. Stay patient.";
  
  return {
    tiles,
    instruction,
    metadata: {
      symbol: signals.symbol,
      price: Math.round(signals.price * 100) / 100,
      pctChange: Math.round(signals.pctChange * 100) / 100,
      sentiment: signals.sentimentScore > 0.3 ? "Bullish" : signals.sentimentScore < -0.3 ? "Bearish" : "Neutral"
    }
  };
}

export const tileExplanations: Record<TileType, string> = {
  panic: "🔴 PANIC: Market crashed. Emotional selling often locks losses. Tip: Check if fundamentals changed.",
  fear: "🔵 FEAR: Market pulled back. This is where discipline pays. Tip: Look at volume — is this real?",
  fomo: "🟡 FOMO: Hype spike. Many people chase breaks and get burned. Tip: Set stop loss or reduce size.",
  greed: "🟣 GREED: Quick gains tempt us. High reversal risk. Consider risk/reward carefully.",
  stable: "🟢 STABLE: Long-term path. Diversified, low-volatility. Perfect for SIPs and core holdings.",
  neutral: "⚪ NEUTRAL: Regular trading environment. No extreme signals."
};
