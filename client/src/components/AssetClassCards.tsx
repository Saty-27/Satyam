import { motion } from "framer-motion";
import { TrendingUp, BarChart3, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AssetClassCards() {
  const assetClasses = [
    {
      name: "Equities (Stocks)",
      icon: TrendingUp,
      risk: "Medium-High",
      riskColor: "#FF6B6B",
      avgReturn: "12-18%",
      returnColor: "#00F5A0",
      description: "Direct stock investments with emotional guidance",
      why: "A.I.R. prevents emotional trading mistakes",
      color: "#6C63FF",
      bgGradient: "from-violet-500/20 to-violet-500/5"
    },
    {
      name: "Bonds & Fixed Income",
      icon: BarChart3,
      risk: "Low-Medium",
      riskColor: "#FFD93D",
      avgReturn: "6-9%",
      returnColor: "#4ECDC4",
      description: "Stable income streams with risk management",
      why: "Prevents panic selling during volatility",
      color: "#4ECDC4",
      bgGradient: "from-cyan-500/20 to-cyan-500/5"
    },
    {
      name: "Precious Metals & Commodities",
      icon: Coins,
      risk: "Medium",
      riskColor: "#FFD93D",
      avgReturn: "8-12%",
      returnColor: "#FFD93D",
      description: "Diversification with inflation hedging",
      why: "Balanced portfolio allocation",
      color: "#FFD93D",
      bgGradient: "from-yellow-500/20 to-yellow-500/5"
    }
  ];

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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Invest Beyond Just Stocks
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A.I.R. guides across multiple asset classes for true portfolio diversification
          </p>
        </motion.div>

        {/* Asset Class Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {assetClasses.map((asset, index) => (
            <motion.div
              key={asset.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`glass rounded-xl p-6 border border-white/10 backdrop-blur-xl bg-gradient-to-br ${asset.bgGradient}`}
              style={{
                borderColor: `${asset.color}40`,
              }}
            >
              {/* Icon */}
              <motion.div
                className="rounded-lg p-3 w-fit mb-4"
                style={{
                  background: `${asset.color}20`,
                }}
                animate={{
                  boxShadow: [`0 0 0px ${asset.color}00`, `0 0 15px ${asset.color}40`, `0 0 0px ${asset.color}00`],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <asset.icon className="h-6 w-6" style={{ color: asset.color }} />
              </motion.div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-4">{asset.name}</h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-6">{asset.description}</p>

              {/* Risk & Return */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Risk Level</span>
                  <span className="font-semibold" style={{ color: asset.riskColor }}>
                    {asset.risk}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Avg Return</span>
                  <motion.span
                    className="font-semibold"
                    style={{ color: asset.returnColor }}
                    animate={{
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                  >
                    {asset.avgReturn}
                  </motion.span>
                </div>
              </div>

              {/* Why A.I.R */}
              <div className="mb-6 pb-6 border-t border-white/5">
                <p className="text-xs text-muted-foreground mb-2">Why A.I.R. is Better</p>
                <p className="text-sm text-emerald-400 font-semibold">{asset.why}</p>
              </div>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full px-4 py-2 rounded-lg text-sm font-semibold transition-all text-white"
                style={{
                  background: `linear-gradient(135deg, ${asset.color}, ${asset.color}99)`,
                  boxShadow: `0 0 15px ${asset.color}30`,
                }}
              >
                Explore {asset.name}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Info Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass rounded-xl p-6 border border-white/10 backdrop-blur-xl bg-gradient-to-r from-cyan-500/10 to-violet-500/10 text-center"
        >
          <p className="text-muted-foreground mb-2">
            Compare this to traditional trading apps that focus only on stocks
          </p>
          <p className="font-bold">
            A.I.R. provides emotional guidance for ALL asset classes
          </p>
        </motion.div>
      </div>
    </div>
  );
}
