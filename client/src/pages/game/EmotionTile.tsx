import { motion } from "framer-motion";
import { AlertTriangle, Zap, Eye, Snowflake, TrendingUp } from "lucide-react";
import type { Tile } from "./GameEngine";

interface EmotionTileProps {
  tile: Tile;
  onClick: () => void;
  disabled: boolean;
}

const emotionConfig = {
  panic: {
    color: "#ef4444",
    label: "PANIC",
    icon: AlertTriangle,
    glow: "shadow-[0_0_20px_rgba(239,68,68,0.8)]"
  },
  fear: {
    color: "#fbbf24",
    label: "FEAR",
    icon: AlertTriangle,
    glow: "shadow-[0_0_20px_rgba(251,191,36,0.8)]"
  },
  fomo: {
    color: "#8b5cf6",
    label: "FOMO",
    icon: Eye,
    glow: "shadow-[0_0_20px_rgba(139,92,246,0.8)]"
  },
  greed: {
    color: "#06b6d4",
    label: "GREED",
    icon: Zap,
    glow: "shadow-[0_0_20px_rgba(6,182,212,0.8)]"
  },
  stable: {
    color: "#10b981",
    label: "STABLE",
    icon: TrendingUp,
    glow: "shadow-[0_0_20px_rgba(16,185,129,0.8)]"
  },
  neutral: {
    color: "#9ca3af",
    label: "NEUTRAL",
    icon: TrendingUp,
    glow: "shadow-[0_0_20px_rgba(156,163,175,0.8)]"
  }
};

export function EmotionTile({ tile, onClick, disabled }: EmotionTileProps) {
  const config = emotionConfig[tile.emotion] || emotionConfig.neutral;
  const Icon = config.icon;

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { scale: 1.05 } : undefined}
      whileTap={!disabled ? { scale: 0.95 } : undefined}
      className={`relative w-full aspect-square rounded-lg border-2 transition-all ${
        disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
      } ${config.glow}`}
      style={{
        borderColor: config.color,
        backgroundColor: `${config.color}15`
      }}
    >
      <div className="absolute inset-0 rounded-lg overflow-hidden">
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0"
          style={{ backgroundColor: `${config.color}20` }}
        />
      </div>

      <div className="relative h-full flex flex-col items-center justify-center gap-1">
        <Icon className="w-6 h-6 sm:w-8 sm:h-8" style={{ color: config.color }} />
        <span className="text-xs sm:text-sm font-bold" style={{ color: config.color }}>
          {config.label}
        </span>
      </div>
    </motion.button>
  );
}
