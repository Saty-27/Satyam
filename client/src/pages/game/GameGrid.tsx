import { motion } from "framer-motion";
import { EmotionTile } from "./EmotionTile";
import type { Tile } from "./GameEngine";

interface GameGridProps {
  tiles: Tile[];
  onTileClick: (tileId: string) => void;
  gameActive: boolean;
}

export function GameGrid({ tiles, onTileClick, gameActive }: GameGridProps) {
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4 w-full max-w-md mx-auto">
      {tiles.map((tile, index) => (
        <motion.div
          key={tile.id}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.05 }}
        >
          <EmotionTile
            tile={tile}
            onClick={() => gameActive && onTileClick(tile.id)}
            disabled={!gameActive}
          />
        </motion.div>
      ))}
    </div>
  );
}
