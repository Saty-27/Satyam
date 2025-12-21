import { motion } from "framer-motion";
import { TrendingDown, AlertTriangle, TrendingUp, Zap, Flame, AlertCircle } from "lucide-react";

export default function EmotionalReturns() {
  const emotionImpacts = [
    {
      emotion: "Fear",
      icon: TrendingDown,
      impact: "-15-25% Returns",
      fix: "Hold Alert",
      description: "Prevents panic selling at market lows",
      color: "#FF6B6B",
      bgGradient: "from-red-500/20 to-red-500/5"
    },
    {
      emotion: "FOMO",
      icon: Flame,
      impact: "-20-30% Returns",
      fix: "Cooling Signal",
      description: "Stops buying at market peaks",
      color: "#FFD93D",
      bgGradient: "from-yellow-500/20 to-yellow-500/5"
    },
    {
      emotion: "Greed",
      icon: TrendingUp,
      impact: "-10-18% Returns",
      fix: "Auto-Balance",
      description: "Rebalances when over-invested",
      color: "#00F5A0",
      bgGradient: "from-emerald-500/20 to-emerald-500/5"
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
          <div className="flex items-center justify-center gap-2 mb-4">
            <AlertCircle className="h-6 w-6 text-red-400" />
            <h2 className="text-3xl md:text-4xl font-bold text-gradient-red">
              Your Biggest Portfolio Risk is Emotion
            </h2>
          </div>
          <p className="text-muted-foreground text-lg">
            See how emotional biases cost real money and how A.I.R. fixes them
          </p>
        </motion.div>

        {/* Impact Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {emotionImpacts.map((item, index) => (
            <motion.div
              key={item.emotion}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`glass rounded-xl p-6 border border-white/10 backdrop-blur-xl bg-gradient-to-br ${item.bgGradient}`}
              style={{
                borderColor: `${item.color}40`,
              }}
            >
              {/* Header with Icon */}
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  className="rounded-lg p-3"
                  style={{
                    background: `${item.color}20`,
                  }}
                  animate={{
                    boxShadow: [`0 0 0px ${item.color}00`, `0 0 15px ${item.color}40`, `0 0 0px ${item.color}00`],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  <item.icon className="h-6 w-6" style={{ color: item.color }} />
                </motion.div>
                <div>
                  <p className="text-sm text-muted-foreground">Emotion</p>
                  <p className="font-bold text-lg" style={{ color: item.color }}>
                    {item.emotion}
                  </p>
                </div>
              </div>

              {/* Impact Section */}
              <div className="mb-4 pb-4 border-b border-white/5">
                <p className="text-xs text-muted-foreground mb-1">Typical Impact</p>
                <p className="font-bold text-lg" style={{ color: item.color }}>
                  {item.impact}
                </p>
              </div>

              {/* Fix Section */}
              <div className="mb-4">
                <p className="text-xs text-muted-foreground mb-1">A.I.R. Solution</p>
                <p className="font-semibold text-emerald-400">{item.fix}</p>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground">{item.description}</p>

              {/* Checkmark Animation */}
              <motion.div
                className="mt-4 pt-4 border-t border-white/5"
                animate={{
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <p className="text-xs text-emerald-400 font-semibold">✓ PROTECTION ACTIVE</p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid md:grid-cols-3 gap-4 glass rounded-xl p-6 border border-white/10 backdrop-blur-xl"
        >
          {[
            { label: "Users Protected", value: "10,000+", color: "text-emerald-400" },
            { label: "Avg Returns Saved", value: "+12-18%", color: "text-cyan-400" },
            { label: "Emotional Bias Prevented", value: "99.2%", color: "text-violet-400" }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
              <motion.p
                className={`text-2xl md:text-3xl font-bold ${stat.color}`}
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              >
                {stat.value}
              </motion.p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
