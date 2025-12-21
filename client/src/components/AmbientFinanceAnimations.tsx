import { motion } from "framer-motion";

export default function AmbientFinanceAnimations() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Floating Rupee Symbols */}
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.div
          key={`rupee-${i}`}
          className="absolute text-2xl font-bold"
          style={{
            left: `${10 + i * 18}%`,
            top: `${20 + Math.random() * 30}%`,
            opacity: 0.3,
            color: i % 2 === 0 ? "#00F5A0" : "#6C63FF"
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 0.5, 0],
            x: [0, Math.random() * 20 - 10, 0],
          }}
          transition={{
            duration: 8 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        >
          ₹
        </motion.div>
      ))}

      {/* Profit Arrows */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`arrow-${i}`}
          className="absolute text-xl"
          style={{
            right: `${15 + i * 20}%`,
            top: `${40 + i * 15}%`,
            opacity: 0.4,
            color: "#00F5A0"
          }}
          animate={{
            y: [0, -50, 0],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.6,
          }}
        >
          ↑
        </motion.div>
      ))}

      {/* Subtle Graph Waves */}
      {[0, 1, 2, 3].map((i) => (
        <svg
          key={`wave-${i}`}
          className="absolute"
          style={{
            left: `${i * 25}%`,
            bottom: `${10 + i * 5}%`,
            opacity: 0.15,
            width: "200px",
            height: "80px",
          }}
          viewBox="0 0 200 80"
        >
          <motion.path
            d="M 0,40 Q 50,20 100,40 T 200,40"
            stroke="#6C63FF"
            strokeWidth="2"
            fill="none"
            animate={{
              x: [-200, 0],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </svg>
      ))}

      {/* Coin Reflections */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`coin-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${20 + i * 30}%`,
            bottom: `${5 + i * 10}%`,
            width: "40px",
            height: "40px",
            background: `radial-gradient(135deg, ${"#FFD93D"}, ${"#FFD93D"}60)`,
            opacity: 0.15,
            boxShadow: "0 0 20px #FFD93D40",
          }}
          animate={{
            y: [0, -80, 0],
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 1,
          }}
        />
      ))}
    </div>
  );
}
