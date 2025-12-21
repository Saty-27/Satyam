import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WealthSimulator() {
  const [riskLevel, setRiskLevel] = useState<"low" | "medium" | "high">("medium");
  const [displayValue, setDisplayValue] = useState(10000);
  const [chartAnimation, setChartAnimation] = useState(0);

  // Risk profiles with different growth rates
  const riskProfiles = {
    low: { label: "Beginner", color: "#4ECDC4", target: 16800, rate: 5.6 },
    medium: { label: "Balanced", color: "#6C63FF", target: 27400, rate: 10.8 },
    high: { label: "Ambitious", color: "#FF6B6B", target: 42900, rate: 16.7 }
  };

  const profile = riskProfiles[riskLevel];

  // Animate the value counter and chart
  useEffect(() => {
    let start = 10000;
    const increment = (profile.target - 10000) / 120;
    let frame = 0;

    const interval = setInterval(() => {
      frame++;
      start += increment;
      if (start >= profile.target) {
        setDisplayValue(Math.floor(profile.target));
        clearInterval(interval);
      } else {
        setDisplayValue(Math.floor(start));
      }
      setChartAnimation(frame / 120);
    }, 16);

    return () => clearInterval(interval);
  }, [riskLevel, profile.target]);

  // Generate chart points based on wealth growth
  const generateChartPoints = () => {
    const points = [];
    for (let i = 0; i <= 5; i++) {
      const x = (i / 5) * 100;
      const progress = Math.min(i / 5, chartAnimation);
      const baseValue = 10000 + (profile.target - 10000) * progress;
      const y = 80 - (baseValue - 10000) / (profile.target - 10000) * 60;
      points.push(`${x},${y}`);
    }
    return points.join(" ");
  };

  return (
    <div className="relative py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gradient-cyan">
            Real-Time Wealth Simulator
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See how A.I.R. transforms your investments over time with emotional intelligence
          </p>
        </motion.div>

        {/* Main Simulator Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 md:p-12 border border-white/10 backdrop-blur-xl"
        >
          {/* Risk Toggle Buttons */}
          <div className="flex flex-wrap gap-4 mb-12 justify-center">
            {(Object.keys(riskProfiles) as Array<keyof typeof riskProfiles>).map((key) => (
              <motion.button
                key={key}
                onClick={() => setRiskLevel(key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  riskLevel === key
                    ? `bg-gradient-to-r text-white shadow-lg`
                    : "bg-white/5 hover:bg-white/10 text-muted-foreground"
                }`}
                style={
                  riskLevel === key
                    ? {
                        background: `linear-gradient(135deg, ${riskProfiles[key].color}, ${riskProfiles[key].color}99)`,
                        boxShadow: `0 0 20px ${riskProfiles[key].color}40`,
                      }
                    : {}
                }
              >
                {riskProfiles[key].label}
              </motion.button>
            ))}
          </div>

          {/* Wealth Display */}
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left: Numbers and Info */}
            <motion.div className="flex flex-col justify-center">
              <p className="text-muted-foreground mb-2">Initial Investment</p>
              <p className="text-3xl font-bold text-foreground mb-8">₹10,000</p>

              <p className="text-muted-foreground mb-2">After 5 Years with {profile.label}</p>
              <motion.div
                className="mb-8"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <p className="text-5xl md:text-6xl font-bold mb-2" style={{ color: profile.color }}>
                  ₹{displayValue.toLocaleString("en-IN")}
                </p>
              </motion.div>

              <p className="text-muted-foreground mb-2">Annual Returns</p>
              <p className="text-2xl font-bold text-emerald-400">{profile.rate}% avg</p>
            </motion.div>

            {/* Right: Chart */}
            <motion.div className="flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-64">
                {/* Grid background */}
                {[20, 40, 60, 80].map((y) => (
                  <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,0.05)" />
                ))}

                {/* Chart line */}
                <motion.polyline
                  points={generateChartPoints()}
                  fill="none"
                  stroke={profile.color}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                />

                {/* Area under chart */}
                <motion.polygon
                  points={`0,100 ${generateChartPoints()} 100,100`}
                  fill={profile.color}
                  fillOpacity="0.1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                />

                {/* Y-axis labels */}
                <text x="2" y="95" fontSize="8" fill="rgba(255,255,255,0.4)">
                  10k
                </text>
                <text x="2" y="15" fontSize="8" fill="rgba(255,255,255,0.4)">
                  {Math.round(profile.target / 1000)}k
                </text>

                {/* X-axis labels */}
                <text x="2" y="100" fontSize="8" fill="rgba(255,255,255,0.4)">
                  Now
                </text>
                <text x="92" y="100" fontSize="8" fill="rgba(255,255,255,0.4)">
                  5 yrs
                </text>
              </svg>
            </motion.div>
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 text-center"
          >
            <Button
              className="px-8 py-6 text-lg font-semibold rounded-lg bg-gradient-to-r hover:shadow-lg transition-all"
              style={{
                background: `linear-gradient(135deg, ${profile.color}, ${profile.color}cc)`,
                boxShadow: `0 0 30px ${profile.color}40`,
              }}
            >
              <TrendingUp className="h-5 w-5 mr-2" />
              Start Your Journey
            </Button>
          </motion.div>
        </motion.div>

        {/* Bottom Info */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-muted-foreground text-sm mt-6"
        >
          Historical projections based on market data. Past performance doesn't guarantee future results.
        </motion.p>
      </div>
    </div>
  );
}
