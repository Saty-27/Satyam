import { motion } from "framer-motion";

export default function CandlestickGrowth() {
  // Show 4 candles growing over time
  const candles = [
    { high: 380, low: 360, open: 365, close: 375, label: "Before" },
    { high: 420, low: 380, open: 375, close: 410, label: "A.I.R Week 1" },
    { high: 480, low: 420, open: 410, close: 475, label: "A.I.R Week 2" },
    { high: 550, low: 480, open: 475, close: 540, label: "A.I.R Week 3" },
  ];

  const maxPrice = 560;
  const minPrice = 350;
  const range = maxPrice - minPrice;

  return (
    <div className="w-full flex flex-col items-center justify-center py-8">
      <div className="flex items-end justify-center gap-8 h-48 px-6 mb-6">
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
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="flex flex-col items-center"
            >
              {/* Wick */}
              <div
                className="w-0.5 bg-gradient-to-b from-gray-400 to-gray-300"
                style={{ height: `${wickHeight}%` }}
              />
              
              {/* Body with glow */}
              <motion.div
                className={`w-8 rounded-sm bg-gradient-to-r ${isGreen ? "from-green-400 to-green-500" : "from-red-400 to-red-500"}`}
                style={{ height: `${bodyHeight}%` }}
                animate={{
                  boxShadow: [
                    `0 0 0px rgba(${isGreen ? "34, 197, 94" : "239, 68, 68"}, 0.3)`,
                    `0 0 20px rgba(${isGreen ? "34, 197, 94" : "239, 68, 68"}, 0.8)`,
                    `0 0 0px rgba(${isGreen ? "34, 197, 94" : "239, 68, 68"}, 0.3)`,
                  ]
                }}
                transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2 }}
              />

              {/* Label */}
              <p className="text-xs text-gray-400 mt-3 text-center font-bold">{candle.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Growth indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-center"
      >
        <p className="text-green-400 font-bold text-lg">📊 +45% Growth with A.I.R</p>
        <p className="text-gray-400 text-sm">Smart emotional optimization</p>
      </motion.div>
    </div>
  );
}
