import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useState, useMemo } from 'react';
import { TrendingUp, Zap } from 'lucide-react';

interface PortfolioAllocationGraphProps {
  holdings: Array<{ company: string; shares: number; value: number }>;
}

export default function PortfolioAllocationGraph({ holdings }: PortfolioAllocationGraphProps) {
  const [allocations, setAllocations] = useState({
    tech: 32,
    banking: 28,
    energy: 18,
    others: 22
  });

  const sectors = [
    { name: 'IT Services', key: 'tech', color: '#6C63FF', returnRate: 14 },
    { name: 'Banking', key: 'banking', color: '#00D4FF', returnRate: 10 },
    { name: 'Energy', key: 'energy', color: '#FF6B9D', returnRate: 8 },
    { name: 'Others', key: 'others', color: '#00F5A0', returnRate: 6 }
  ];

  // Calculate weighted return based on allocation
  const calculateProjections = (alloc: typeof allocations) => {
    const baseInvestment = holdings.reduce((sum, h) => sum + h.value, 0) || 425000;
    const weights = {
      tech: (alloc.tech / 100) * 14,
      banking: (alloc.banking / 100) * 10,
      energy: (alloc.energy / 100) * 8,
      others: (alloc.others / 100) * 6
    };
    const totalReturn = weights.tech + weights.banking + weights.energy + weights.others;

    return {
      year1: Math.round(baseInvestment * (totalReturn / 100)),
      year5: Math.round(baseInvestment * Math.pow(1 + totalReturn / 100, 5) - baseInvestment),
      year10: Math.round(baseInvestment * Math.pow(1 + totalReturn / 100, 10) - baseInvestment)
    };
  };

  const projections = calculateProjections(allocations);

  // Generate smooth curve data for visualization
  const generateCurveData = () => {
    const data = [];
    for (let i = 1; i <= 10; i++) {
      const totalReturn = (allocations.tech / 100) * 14 + (allocations.banking / 100) * 10 + (allocations.energy / 100) * 8 + (allocations.others / 100) * 6;
      const baseValue = holdings.reduce((sum, h) => sum + h.value, 0) || 425000;
      const futureValue = Math.round(baseValue * Math.pow(1 + totalReturn / 100, i));
      data.push({
        year: i,
        current: Math.round(baseValue * Math.pow(1.08, i)),
        new: futureValue,
        label: i === 1 ? '1Y' : i === 5 ? '5Y' : i === 10 ? '10Y' : ''
      });
    }
    return data;
  };

  const chartData = useMemo(() => generateCurveData(), [allocations, holdings]);

  const handleAllocationChange = (sector: keyof typeof allocations, value: number) => {
    const sum = Object.values(allocations).reduce((a, b) => a + b, 0);
    const diff = sum - 100;
    
    if (diff === 0) {
      setAllocations(prev => ({ ...prev, [sector]: value }));
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3"
      >
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center border border-primary/50"
        >
          <Zap className="w-6 h-6 text-primary" />
        </motion.div>
        <div>
          <h3 className="text-2xl font-bold neon-text">Adjust Sector Allocation</h3>
          <p className="text-sm text-muted-foreground">Customize your portfolio distribution</p>
        </div>
      </motion.div>

      {/* Sliders */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-2xl p-8 space-y-6"
      >
        {sectors.map((sector, idx) => (
          <motion.div
            key={sector.key}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + idx * 0.1 }}
            className="space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: sector.color }}
                />
                <span className="font-semibold text-lg">{sector.name}</span>
              </div>
              <motion.span
                className="text-xl font-bold neon-text"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 0.5 }}
                key={allocations[sector.key as keyof typeof allocations]}
              >
                {allocations[sector.key as keyof typeof allocations]}%
              </motion.span>
            </div>

            <div className="relative h-8 bg-white/5 rounded-full overflow-hidden border border-white/10 group">
              <motion.div
                className="h-full flex items-center px-4 cursor-pointer transition-all"
                style={{
                  width: `${allocations[sector.key as keyof typeof allocations]}%`,
                  backgroundColor: sector.color,
                  boxShadow: `0 0 20px ${sector.color}40`
                }}
                whileHover={{ scale: 1.02 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  animate={{ x: ['100%', '-100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              </motion.div>
              
              <input
                type="range"
                min="0"
                max="60"
                value={allocations[sector.key as keyof typeof allocations]}
                onChange={(e) => {
                  const newVal = parseInt(e.target.value);
                  const current = allocations[sector.key as keyof typeof allocations];
                  const diff = newVal - current;
                  
                  setAllocations(prev => {
                    const updated = { ...prev };
                    updated[sector.key as keyof typeof allocations] = newVal;
                    const otherKeys = Object.keys(updated).filter(k => k !== sector.key) as (keyof typeof allocations)[];
                    const otherSum = otherKeys.reduce((sum, k) => sum + updated[k], 0);
                    
                    if (otherSum > 100 - newVal) {
                      const excess = otherSum - (100 - newVal);
                      otherKeys.forEach(k => {
                        updated[k] = Math.max(0, updated[k] - excess / otherKeys.length);
                      });
                    }
                    
                    return updated;
                  });
                }}
                className="absolute inset-0 w-full opacity-0 cursor-pointer"
              />
            </div>
          </motion.div>
        ))}
        
        <div className="pt-4 flex items-center justify-between text-sm border-t border-white/10">
          <span className="text-muted-foreground">Total Allocation</span>
          <span className="font-bold text-primary">100%</span>
        </div>
      </motion.div>

      {/* Return Projections */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="grid grid-cols-3 gap-4"
      >
        {[
          { year: 'Year 1', value: projections.year1 },
          { year: '5 Years', value: projections.year5 },
          { year: '10 Years', value: projections.year10 }
        ].map((proj, idx) => (
          <motion.div
            key={idx}
            className="glass rounded-xl p-6 text-center border border-primary/20"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-muted-foreground text-sm mb-2">{proj.year}</p>
            <p className="text-2xl font-bold text-emerald-400">
              ₹{(proj.value / 100000).toFixed(2)}L
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Line Chart - Moving Graph */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-8 border border-primary/20"
      >
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="text-xl font-bold">Return Projections</h3>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6C63FF" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6C63FF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00D4FF" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="year" 
              stroke="rgba(255,255,255,0.3)"
              label={{ value: 'Years', position: 'insideBottomRight', offset: -5, fill: 'rgba(255,255,255,0.5)' }}
            />
            <YAxis 
              stroke="rgba(255,255,255,0.3)"
              label={{ value: 'Portfolio Value (₹)', angle: -90, position: 'insideLeft', fill: 'rgba(255,255,255,0.5)' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(12, 14, 26, 0.95)',
                border: '1px solid rgba(108, 99, 255, 0.3)',
                borderRadius: '12px',
                color: '#fff'
              }}
              formatter={(value: number) => `₹${(value / 100000).toFixed(2)}L`}
            />
            <Area 
              type="monotone" 
              dataKey="current" 
              stroke="#6C63FF" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorCurrent)"
              name="Current Allocation"
              isAnimationActive={true}
              animationDuration={1500}
            />
            <Area 
              type="monotone" 
              dataKey="new" 
              stroke="#00D4FF" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorNew)"
              name="New Allocation"
              isAnimationActive={true}
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>

        <div className="mt-6 flex items-center justify-center gap-8 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">Current Allocation</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-secondary" />
            <span className="text-muted-foreground">New Allocation</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
