import { motion } from 'framer-motion';
import { TrendingUp, Zap, Target, AlertCircle } from 'lucide-react';
import { useEffect, useState } from 'react';

interface StockHolding {
  company: string;
  shares: number;
  value: number;
}

interface AnimatedStockAllocationProps {
  holdings: StockHolding[];
}

const AnimatedCounter = ({ value, decimals = 0 }: { value: number; decimals?: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startValue = 0;
    const endValue = value;
    const duration = 1500;
    const steps = 60;
    const increment = endValue / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      startValue += increment;
      setCount(Math.min(startValue, endValue));

      if (currentStep === steps) {
        clearInterval(timer);
        setCount(endValue);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return <span>{count.toFixed(decimals)}</span>;
};

export default function AnimatedStockAllocation({ holdings }: AnimatedStockAllocationProps) {
  const totalValue = holdings.reduce((sum, h) => sum + h.value, 0);
  const COLORS = ['#6C63FF', '#00F5A0', '#FF6B9D', '#FFA500', '#00D4FF', '#FF69B4', '#00FF88'];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', stiffness: 100, damping: 12 },
    },
  };

  const barVariants = {
    hidden: { width: '0%', opacity: 0 },
    visible: (width: number) => ({
      width: `${width}%`,
      opacity: 1,
      transition: { duration: 1.4, ease: 'easeOut', type: 'tween' },
    }),
  };

  const getRiskLevel = (percentage: number) => {
    if (percentage > 40) return { level: 'HIGH', color: '#FF6B9D', icon: '⚠️' };
    if (percentage > 20) return { level: 'MEDIUM', color: '#FFA500', icon: '⚡' };
    return { level: 'BALANCED', color: '#00F5A0', icon: '✓' };
  };

  return (
    <div className="space-y-8">
      {/* Animated Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <div className="flex items-center gap-4">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center border border-primary/50"
          >
            <Zap className="w-6 h-6 text-primary" />
          </motion.div>
          <div>
            <h3 className="text-2xl font-bold neon-text">Portfolio Allocation</h3>
            <p className="text-sm text-muted-foreground">Real-time stock distribution & risk analysis</p>
          </div>
        </div>
      </motion.div>

      {/* Total Value Card with Animated Counter */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="glass rounded-2xl p-8 bg-gradient-to-br from-primary/15 via-secondary/10 to-primary/5 border border-primary/20 overflow-hidden relative"
      >
        {/* Animated Background Glow */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-xl opacity-0"
          animate={{ opacity: [0, 0.3, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <div className="relative flex items-center justify-between">
          <div className="space-y-3">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Total Portfolio Value</p>
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-1"
            >
              <div className="text-5xl font-black neon-text">
                ₹<AnimatedCounter value={totalValue} decimals={0} />
              </div>
              <p className="text-xs text-emerald-400 font-semibold">
                {holdings.length} holdings tracked
              </p>
            </motion.div>
          </div>

          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative flex-shrink-0"
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center border-2 border-primary/40 relative">
              <TrendingUp className="w-12 h-12 text-primary" />
              <motion.div
                className="absolute inset-2 rounded-full border-2 border-transparent border-t-primary border-r-secondary"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Allocation Bars with Enhanced Animations */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {holdings.map((holding, index) => {
          const percentage = (holding.value / totalValue) * 100;
          const color = COLORS[index % COLORS.length];
          const risk = getRiskLevel(percentage);

          return (
            <motion.div
              key={index}
              variants={itemVariants}
              className="space-y-3 group"
              whileHover={{ scale: 1.02 }}
            >
              {/* Company Info and Percentage */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <motion.div
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: color }}
                    animate={{
                      scale: [1, 1.3, 1],
                      boxShadow: [
                        `0 0 0px ${color}`,
                        `0 0 12px ${color}80`,
                        `0 0 0px ${color}`,
                      ],
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      delay: index * 0.15,
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-lg truncate">{holding.company}</p>
                    <p className="text-xs text-muted-foreground">
                      {holding.shares.toLocaleString('en-IN')} shares
                    </p>
                  </div>
                </div>

                {/* Risk Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="flex-shrink-0 ml-4"
                >
                  <div
                    className="px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1"
                    style={{
                      backgroundColor: `${risk.color}20`,
                      border: `1px solid ${risk.color}60`,
                      color: risk.color,
                    }}
                  >
                    <span>{risk.icon}</span>
                    <span>{risk.level}</span>
                  </div>
                </motion.div>
              </div>

              {/* Main Bar Container */}
              <div className="space-y-2">
                <div
                  className="h-12 rounded-lg overflow-hidden bg-white/5 border border-white/10 group-hover:border-white/20 transition-colors relative"
                  style={{
                    boxShadow: `inset 0 0 20px ${color}10`,
                  }}
                >
                  {/* Animated Fill Bar */}
                  <motion.div
                    className="h-full flex items-center px-4 relative"
                    style={{ backgroundColor: `${color}` }}
                    custom={percentage}
                    variants={barVariants}
                    initial="hidden"
                    animate="visible"
                    whileHover={{ scale: 1.02 }}
                  >
                    {/* Shimmer Effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      animate={{
                        x: ['100%', '-100%'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'linear',
                        delay: index * 0.2,
                      }}
                    />

                    {/* Percentage Text */}
                    {percentage > 15 && (
                      <motion.span
                        className="text-sm font-bold text-white relative z-10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 + index * 0.1 }}
                      >
                        <AnimatedCounter value={percentage} decimals={1} />%
                      </motion.span>
                    )}

                    {/* Glowing Border Effect */}
                    <motion.div
                      className="absolute inset-0 rounded-lg pointer-events-none"
                      animate={{
                        boxShadow: [
                          `inset 0 0 0px ${color}`,
                          `inset 0 0 15px ${color}80`,
                          `inset 0 0 0px ${color}`,
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.15,
                      }}
                    />
                  </motion.div>
                </div>

                {/* Value and Range Info */}
                <div className="flex items-center justify-between px-2">
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 + index * 0.1 }}
                    className="text-sm font-semibold"
                  >
                    ₹<AnimatedCounter value={holding.value} decimals={0} />
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 + index * 0.1 }}
                    className="text-xs text-muted-foreground"
                  >
                    {percentage > 40 ? '⚠️ Concentrated' : percentage > 20 ? '⚡ Moderate' : '✓ Well Diversified'}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Diversification Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 + holdings.length * 0.1 }}
        className="glass rounded-2xl p-6 bg-gradient-to-r from-cyan-500/10 to-primary/10 border border-primary/20"
      >
        <div className="flex items-center gap-4">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-400/50 flex-shrink-0"
          >
            <Target className="w-6 h-6 text-cyan-400" />
          </motion.div>
          <div className="flex-1">
            <p className="font-bold text-lg">
              Diversification Score: <span className="text-cyan-400">
                <AnimatedCounter value={holdings.length > 1 ? Math.min(holdings.length * 20, 95) : 50} decimals={0} />
              </span>%
            </p>
            <p className="text-sm text-muted-foreground">
              {holdings.length <= 2 ? 'Consider adding more stocks for better diversification' : 'Good portfolio diversity'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Concentration Warning */}
      {holdings.some((h) => (h.value / totalValue) * 100 > 40) && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + holdings.length * 0.12 }}
          className="glass rounded-2xl p-6 bg-gradient-to-r from-rose-500/10 to-orange-500/10 border border-rose-400/30"
        >
          <div className="flex items-start gap-4">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center flex-shrink-0 border border-rose-400/50"
            >
              <AlertCircle className="w-6 h-6 text-rose-400" />
            </motion.div>
            <div className="flex-1">
              <p className="font-bold text-rose-300">Portfolio Concentration Alert</p>
              <p className="text-sm text-muted-foreground mt-1">
                One or more holdings exceed 40% of portfolio value. Consider rebalancing for better risk management.
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
