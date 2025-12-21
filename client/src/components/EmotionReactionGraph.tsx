import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export default function EmotionReactionGraph() {
  const svgRef = useRef<SVGSVGElement>(null);

  // Generate smooth wave data
  const generateWaveData = () => {
    const points = [];
    for (let i = 0; i <= 100; i++) {
      const x = (i / 100) * 400;
      const y = 80 + Math.sin((i / 100) * Math.PI * 3) * 40 + Math.cos((i / 100) * Math.PI * 1.5) * 20;
      points.push({ x, y });
    }
    return points;
  };

  const wavePoints = generateWaveData();
  const pathData = `M ${wavePoints.map(p => `${p.x},${p.y}`).join(' L ')}`;

  // Generate particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 400,
    y: 60 + Math.random() * 80,
    delay: Math.random() * 2,
  }));

  return (
    <div className="w-full h-64 flex flex-col items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-2xl"
      >
        {/* SVG Container */}
        <svg
          ref={svgRef}
          viewBox="0 0 400 200"
          className="w-full"
          style={{ filter: "drop-shadow(0 0 20px rgba(34, 197, 94, 0.3))" }}
        >
          {/* Grid lines */}
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22C55E" stopOpacity="1" />
              <stop offset="100%" stopColor="#16A34A" stopOpacity="0.3" />
            </linearGradient>
          </defs>

          {/* Animated wave line */}
          <motion.path
            d={pathData}
            fill="none"
            stroke="url(#waveGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* Glow effect path */}
          <motion.path
            d={pathData}
            fill="none"
            stroke="#22C55E"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />

          {/* Particles */}
          {particles.map((particle) => (
            <motion.circle
              key={particle.id}
              cx={particle.x}
              cy={particle.y}
              r="1.5"
              fill="#22C55E"
              initial={{ opacity: 0, y: particle.y + 50 }}
              animate={{
                opacity: [0, 1, 0],
                y: [particle.y + 50, particle.y - 20, particle.y - 60],
              }}
              transition={{
                duration: 3,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </svg>

        {/* Labels */}
        <div className="flex justify-between text-xs text-gray-500 px-4 mt-3">
          <span>Fear 😟</span>
          <span className="text-green-400 font-bold">Positive 😊</span>
          <span>Euphoria 🚀</span>
        </div>
      </motion.div>
    </div>
  );
}
