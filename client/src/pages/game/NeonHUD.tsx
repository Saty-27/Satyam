import { motion } from "framer-motion";

interface NeonHUDProps {
  score: number;
  timer: number;
  combo: number;
  totalMoves: number;
}

export function NeonHUD({ score, timer, combo, totalMoves }: NeonHUDProps) {
  const timerColor = timer < 10 ? "#ef4444" : timer < 20 ? "#fbbf24" : "#10b981";

  return (
    <div className="flex justify-between items-center w-full max-w-md mx-auto mb-8">
      <motion.div
        className="text-center"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 0.5, repeat: score > 0 ? Infinity : 0 }}
      >
        <p className="text-xs text-white/60 uppercase tracking-wider">Score</p>
        <p className="text-3xl sm:text-4xl font-bold text-transparent bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text">
          {score}
        </p>
      </motion.div>

      <motion.div
        className="text-center"
        style={{
          color: timerColor,
          textShadow: `0 0 20px ${timerColor}60`
        }}
        animate={{ scale: timer < 5 ? [1, 1.2, 1] : 1 }}
        transition={{ duration: 0.5, repeat: timer < 5 ? Infinity : 0 }}
      >
        <p className="text-xs text-white/60 uppercase tracking-wider">Time</p>
        <p className="text-3xl sm:text-4xl font-bold">{timer.toFixed(1)}s</p>
      </motion.div>

      <div className="text-center">
        {combo > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-center"
          >
            <p className="text-xs text-green-400 uppercase tracking-wider">Combo</p>
            <p className="text-3xl sm:text-4xl font-bold text-green-400">{combo}x</p>
          </motion.div>
        )}
      </div>

      <div className="text-center">
        <p className="text-xs text-white/60 uppercase tracking-wider">Moves</p>
        <p className="text-3xl sm:text-4xl font-bold text-cyan-400">{totalMoves}</p>
      </div>
    </div>
  );
}
