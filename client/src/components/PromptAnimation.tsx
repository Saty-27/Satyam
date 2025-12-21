import { motion } from "framer-motion";
import { BarChart3, TrendingUp, Search, Target, Zap } from "lucide-react";

export default function PromptAnimation() {
  const prompts = [
    { text: "Analyze TCS today", icon: BarChart3 },
    { text: "Should I invest ₹10,000?", icon: TrendingUp },
    { text: "Scan my portfolio", icon: Search },
    { text: "Best sectors right now?", icon: Target },
    { text: "Long term picks?", icon: Zap },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const promptVariants = {
    hidden: { opacity: 0, scale: 0.5, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, type: "spring", stiffness: 100 },
    },
  };

  return (
    <motion.div
      className="space-y-3"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false }}
    >
      {prompts.map((prompt, i) => {
        const IconComponent = prompt.icon;
        return (
          <motion.div
            key={i}
            variants={promptVariants}
            whileHover={{ scale: 1.05, x: 10 }}
            className="p-4 rounded-lg border cursor-pointer transition-all hover:border-blue-500/50 hover:bg-blue-500/10"
            style={{ borderColor: "rgba(255, 255, 255, 0.1)" }}
          >
            <div className="flex items-center gap-3">
              <IconComponent className="w-5 h-5 text-blue-400 flex-shrink-0" />
              <p className="text-white font-medium">{prompt.text}</p>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
