import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, AlertCircle } from "lucide-react";

export default function ProfitCounter() {
  const [count, setCount] = useState(0);
  const targetValue = 42378920;

  useEffect(() => {
    let start = 0;
    const increment = targetValue / 120;
    const interval = setInterval(() => {
      start += increment;
      if (start >= targetValue) {
        setCount(targetValue);
        clearInterval(interval);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="fixed top-20 right-4 md:right-6 z-40"
    >
      <div className="glass rounded-2xl px-6 py-4 border border-white/10 backdrop-blur-xl max-w-sm">
        <div className="flex items-start gap-3">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex-shrink-0 mt-1"
          >
            <TrendingUp className="h-5 w-5 text-emerald-400" />
          </motion.div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
              <AlertCircle className="h-3 w-3" />
              Protected from Emotional Losses
            </p>
            <motion.p className="text-lg md:text-xl font-bold text-gradient-emerald">
              ₹{count.toLocaleString("en-IN")}
            </motion.p>
            <p className="text-xs text-muted-foreground mt-2">by A.I.R users globally</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
