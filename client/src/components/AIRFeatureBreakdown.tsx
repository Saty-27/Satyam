import { motion } from "framer-motion";
import { Brain, BarChart3, Target } from "lucide-react";

export default function AIRFeatureBreakdown() {
  const features = [
    {
      icon: Brain,
      title: "Emotion Detection",
      desc: "Identifies fear, greed, FOMO & panic patterns",
      color: "#A78BFA"
    },
    {
      icon: BarChart3,
      title: "Market Analysis",
      desc: "Real-time sentiment, volatility & sector strength",
      color: "#60A5FA"
    },
    {
      icon: Target,
      title: "Smart Optimization",
      desc: "Autonomous rebalancing & predictive alerts",
      color: "#50F5A6"
    }
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6 sm:gap-8 mb-16">
      {features.map((feature, i) => {
        const Icon = feature.icon;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05, y: -8 }}
            className="relative group"
          >
            {/* Glow Effect */}
            <div 
              className="absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-300"
              style={{ backgroundColor: `${feature.color}20` }}
            />
            
            {/* Card */}
            <div
              className="relative rounded-2xl border p-6 sm:p-8 backdrop-blur-sm text-center transition-all duration-300"
              style={{
                backgroundColor: "rgba(255,255,255,0.04)",
                borderColor: `${feature.color}40`,
              }}
            >
              {/* Icon Container */}
              <motion.div
                className="mb-4 inline-block p-3 rounded-full"
                style={{ backgroundColor: `${feature.color}20`, borderColor: `${feature.color}60`, border: "1px solid" }}
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Icon className="w-8 h-8 sm:w-10 sm:h-10" style={{ color: feature.color }} />
              </motion.div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold mb-3">{feature.title}</h3>
              
              {/* Description */}
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">{feature.desc}</p>

              {/* Bottom accent line */}
              <motion.div
                className="mt-4 h-1 rounded-full mx-auto"
                style={{ backgroundColor: feature.color }}
                initial={{ width: 0 }}
                whileInView={{ width: "60%" }}
                transition={{ duration: 0.8, delay: 0.3 + i * 0.15 }}
                viewport={{ once: true }}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
