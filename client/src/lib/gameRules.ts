export type TileType = "panic" | "fear" | "fomo" | "greed" | "stable" | "neutral";

export interface GameTile {
  id: string;
  type: TileType;
  reason: string;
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

export const tileExplanations: Record<TileType, string> = {
  panic: "🔴 PANIC: Market crashed. Emotional selling often locks losses.",
  fear: "🔵 FEAR: Market pullback. This is where discipline pays.",
  fomo: "🟡 FOMO: Hype spike. Many chase and get burned.",
  greed: "🟣 GREED: Quick gains tempt us. High reversal risk.",
  stable: "🟢 STABLE: Long-term path. Perfect for core holdings.",
  neutral: "⚪ NEUTRAL: Regular environment. No extreme signals."
};
