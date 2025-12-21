import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function PortfolioDashboardComparison() {
  const aiCards = [
    { title: "Increase Equity", suggestion: "+10%", reason: "Market momentum" },
    { title: "Reduce Crypto Risk", suggestion: "-5%", reason: "High volatility" },
    { title: "Add Index Funds", suggestion: "+8%", reason: "Stability + growth" },
  ];

  return (
    <div className="w-full space-y-8">
      {/* BEFORE AIR - Downward Portfolio */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="rounded-2xl border p-8 sm:p-12 min-h-80"
        style={{
          backgroundColor: "rgba(255, 77, 77, 0.08)",
          borderColor: "rgba(255, 77, 77, 0.3)",
        }}
      >
        <div className="grid sm:grid-cols-2 gap-8 items-center">
          {/* Left: Icon & Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-center sm:text-left"
          >
            <div className="text-6xl mb-4">😞📉</div>
            <p className="text-lg sm:text-xl text-gray-300">Your portfolio is trending down…</p>
            <p className="text-sm text-gray-500 mt-3">Due to emotional trading decisions</p>
          </motion.div>

          {/* Right: Downward Graph */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <svg viewBox="0 0 350 200" className="w-full h-48">
              <defs>
                <linearGradient id="downGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FF4D4D" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#FF4D4D" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polyline
                points="20,80 70,100 120,90 170,130 220,150 280,180 330,200"
                style={{ fill: "none", stroke: "#FF4D4D", strokeWidth: "3", opacity: "0.8" }}
              />
              <polyline
                points="20,80 70,100 120,90 170,130 220,150 280,180 330,200"
                style={{
                  fill: "url(#downGradient)",
                }}
              />
            </svg>
            <p className="text-center text-sm text-gray-400 mt-4">Portfolio declining before A.I.R activation</p>
          </motion.div>
        </div>

        {/* Timeline Labels */}
        <div className="flex justify-between mt-8 text-sm text-gray-500 font-medium px-4">
          <span>Before</span>
          <span>A.I.R Week 1</span>
          <span>A.I.R Week 2</span>
          <span>A.I.R Week 3</span>
        </div>
      </motion.div>

      {/* AFTER AIR - Upward Portfolio with AI Cards */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="rounded-2xl border p-8 sm:p-12 min-h-96"
        style={{
          backgroundColor: "rgba(80, 245, 166, 0.08)",
          borderColor: "rgba(80, 245, 166, 0.3)",
        }}
      >
        <div className="grid sm:grid-cols-2 gap-8 items-start">
          {/* Left: Icon & Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-center sm:text-left"
          >
            <div className="text-6xl mb-4">😄📈🚀</div>
            <p className="text-lg sm:text-xl text-gray-300">Your portfolio is recovering and growing with A.I.R</p>
            <div className="mt-6 space-y-2">
              <p className="text-2xl font-bold text-green-400">📊 +45% Growth</p>
              <p className="text-sm text-gray-400">Smart emotional optimization</p>
            </div>
          </motion.div>

          {/* Right: Upward Graph */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <svg viewBox="0 0 350 260" className="w-full h-56">
              <defs>
                <linearGradient id="upGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#50F5A6" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#50F5A6" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polyline
                points="20,200 70,170 120,140 170,100 220,70 280,40 330,20"
                style={{ fill: "none", stroke: "#50F5A6", strokeWidth: "3", opacity: "1" }}
              />
              <polyline
                points="20,200 70,170 120,140 170,100 220,70 280,40 330,20"
                style={{
                  fill: "url(#upGradient)",
                }}
              />
            </svg>
            <p className="text-center text-sm text-gray-400 mt-4">Portfolio growing with AI-driven decisions</p>
          </motion.div>
        </div>

        {/* Timeline Labels */}
        <div className="flex justify-between mt-8 text-sm text-gray-500 font-medium px-4 mb-8">
          <span>Before</span>
          <span>A.I.R Week 1</span>
          <span>A.I.R Week 2</span>
          <span>A.I.R Week 3</span>
        </div>

        {/* 3 Floating AI Cards */}
        <div className="grid sm:grid-cols-3 gap-4 mt-8">
          {aiCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
              viewport={{ once: true }}
              animate={{ y: [0, -8, 0] }}
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-xl border backdrop-blur-md cursor-pointer transition-all"
              style={{
                backgroundColor: "rgba(80, 245, 166, 0.1)",
                borderColor: "rgba(80, 245, 166, 0.4)",
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                <h4 className="font-semibold text-sm text-white">{card.title}</h4>
              </div>
              <p className="text-xl font-bold text-green-400 mb-1">{card.suggestion}</p>
              <p className="text-xs text-gray-400">{card.reason}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
