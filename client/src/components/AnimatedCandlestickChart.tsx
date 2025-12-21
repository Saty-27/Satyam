import { motion } from "framer-motion";

export default function AnimatedCandlestickChart() {
  const candles = [
    { high: 520, low: 490, open: 500, close: 515, color: "from-green-400 to-green-500" },
    { high: 530, low: 495, open: 515, close: 505, color: "from-red-400 to-red-500" },
    { high: 535, low: 500, open: 505, close: 525, color: "from-green-400 to-green-500" },
    { high: 545, low: 510, open: 525, close: 540, color: "from-green-400 to-green-500" },
    { high: 550, low: 520, open: 540, close: 535, color: "from-red-400 to-red-500" },
    { high: 555, low: 525, open: 535, close: 550, color: "from-green-400 to-green-500" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const candleVariants = {
    hidden: { opacity: 0, scaleY: 0 },
    visible: {
      opacity: 1,
      scaleY: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const maxPrice = 560;
  const minPrice = 480;
  const range = maxPrice - minPrice;

  return (
    <div className="flex items-end justify-center gap-3 h-64 px-6 py-8">
      <motion.div
        className="flex items-end gap-3 h-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {candles.map((candle, i) => {
          const highPercent = ((candle.high - minPrice) / range) * 100;
          const lowPercent = ((candle.low - minPrice) / range) * 100;
          const wickHeight = highPercent - lowPercent;
          const bodyHigh = Math.max(candle.open, candle.close);
          const bodyLow = Math.min(candle.open, candle.close);
          const bodyHighPercent = ((bodyHigh - minPrice) / range) * 100;
          const bodyLowPercent = ((bodyLow - minPrice) / range) * 100;
          const bodyHeight = bodyHighPercent - bodyLowPercent;
          const isGreen = candle.close > candle.open;

          return (
            <motion.div
              key={i}
              variants={candleVariants}
              className="flex flex-col items-center"
            >
              {/* Wick */}
              <motion.div
                className="w-0.5 bg-gradient-to-b from-gray-400 to-gray-300"
                style={{ height: `${wickHeight}%` }}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
              />
              
              {/* Body */}
              <motion.div
                className={`w-6 rounded-sm bg-gradient-to-r ${candle.color}`}
                style={{ height: `${bodyHeight}%` }}
                whileHover={{ scaleX: 1.3 }}
                animate={{ 
                  boxShadow: [
                    `0 0 0px rgba(${isGreen ? '34, 197, 94' : '239, 68, 68'}, 0.2)`,
                    `0 0 15px rgba(${isGreen ? '34, 197, 94' : '239, 68, 68'}, 0.6)`,
                    `0 0 0px rgba(${isGreen ? '34, 197, 94' : '239, 68, 68'}, 0.2)`,
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
              />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
