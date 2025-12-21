import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import type { EmotionalGameData } from "@/lib/gameEmotions";

interface ScoreSummaryModalProps {
  gameData: EmotionalGameData;
  onPlayAgain: () => void;
  onClose: () => void;
  coachingTips: string[];
  personalityType: string;
}

export function ScoreSummaryModal({
  gameData,
  onPlayAgain,
  onClose,
  coachingTips,
  personalityType
}: ScoreSummaryModalProps) {
  const total = gameData.totalMoves || 1;
  const panicPercent = Math.round((gameData.panicClicks / total) * 100);
  const fomoPercent = Math.round((gameData.fomoChoices / total) * 100);
  const greedPercent = Math.round((gameData.greedChoices / total) * 100);
  const stabilityPercent = Math.round((gameData.stabilityMoves / total) * 100);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-gradient-to-br from-slate-900 to-slate-800 border-2 border-purple-500/50 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl"
        style={{
          boxShadow: "0 0 40px rgba(139, 92, 246, 0.5)"
        }}
      >
        <h2 className="text-3xl font-bold text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text mb-4">
          🎮 Game Over
        </h2>

        <div className="mb-6 space-y-3">
          <div className="text-center">
            <p className="text-white/60 text-sm">Final Score</p>
            <p className="text-4xl font-bold text-cyan-400">{gameData.score}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-3 text-center">
              <p className="text-xs text-red-300">Panic</p>
              <p className="text-2xl font-bold text-red-400">{panicPercent}%</p>
            </div>
            <div className="bg-purple-500/20 border border-purple-500/50 rounded-lg p-3 text-center">
              <p className="text-xs text-purple-300">FOMO</p>
              <p className="text-2xl font-bold text-purple-400">{fomoPercent}%</p>
            </div>
            <div className="bg-cyan-500/20 border border-cyan-500/50 rounded-lg p-3 text-center">
              <p className="text-xs text-cyan-300">Greed</p>
              <p className="text-2xl font-bold text-cyan-400">{greedPercent}%</p>
            </div>
            <div className="bg-green-500/20 border border-green-500/50 rounded-lg p-3 text-center">
              <p className="text-xs text-green-300">Stable</p>
              <p className="text-2xl font-bold text-green-400">{stabilityPercent}%</p>
            </div>
          </div>

          <div className="bg-indigo-500/20 border border-indigo-500/50 rounded-lg p-4 text-center">
            <p className="text-sm text-indigo-300">Your Personality Type</p>
            <p className="text-xl font-bold text-indigo-300 mt-1">{personalityType}</p>
          </div>
        </div>

        <div className="mb-6 bg-slate-800/50 rounded-lg p-4 border border-white/10">
          <p className="text-sm font-semibold text-cyan-300 mb-2">🤖 AI Coach Tips:</p>
          <div className="space-y-2">
            {coachingTips.map((tip, idx) => (
              <p key={idx} className="text-xs text-white/70">{tip}</p>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={onPlayAgain}
            className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-2 rounded-lg"
          >
            Play Again
          </Button>
          <Button
            onClick={onClose}
            className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded-lg"
          >
            Close
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
