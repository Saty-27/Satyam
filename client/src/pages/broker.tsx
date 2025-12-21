import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowLeft, Link as LinkIcon, TrendingUp, Shield, Zap, CheckCircle, LineChart as LineChartIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line, Legend } from 'recharts';

export default function BrokerConnect() {
  const [, setLocation] = useLocation();
  const [selectedBroker, setSelectedBroker] = useState<string | null>("zerodha");
  const [showReallocation, setShowReallocation] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [allocations, setAllocations] = useState({
    it: 32,
    banking: 28,
    energy: 18,
    others: 22
  });

  // Handle reallocate button click with loading
  const handleReallocateClick = () => {
    setIsAnalyzing(true);
    // Simulate AI analysis for 2.5 seconds
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowReallocation(true);
    }, 2500);
  };

  // Calculate projected returns based on sector allocation
  const calculateProjections = (alloc: typeof allocations) => {
    const baseReturns = { it: 14, banking: 10, energy: 8, others: 6 };
    const weighted = (alloc.it * baseReturns.it + alloc.banking * baseReturns.banking + alloc.energy * baseReturns.energy + alloc.others * baseReturns.others) / 100;
    
    return {
      year1: Math.round(425000 * (weighted / 100)),
      year5: Math.round(425000 * Math.pow(1 + weighted / 100, 5) - 425000),
      year10: Math.round(425000 * Math.pow(1 + weighted / 100, 10) - 425000)
    };
  };

  const projections = calculateProjections(allocations);
  const baseProjections = calculateProjections({ it: 32, banking: 28, energy: 18, others: 22 });

  // Mock Portfolio Data
  const portfolioData = {
    totalValue: 425000,
    invested: 380000,
    returns: 45000,
    returnPercent: 11.8,
    holdings: [
      { symbol: 'TCS', company: 'Tata Consultancy Services', shares: 45, price: 3850, value: 173250, allocation: 40.8, change: 5.2 },
      { symbol: 'HDFC', company: 'HDFC Bank', shares: 120, price: 1550, value: 186000, allocation: 43.8, change: 3.1 },
      { symbol: 'INFY', company: 'Infosys', shares: 85, price: 1950, value: 165750, allocation: 39.0, change: 2.8 },
      { symbol: 'RIL', company: 'Reliance Industries', shares: 32, price: 2450, value: 78400, allocation: 18.5, change: -1.2 }
    ],
    sectorAllocation: [
      { name: 'IT Services', value: allocations.it, color: '#8B5CF6' },
      { name: 'Banking', value: allocations.banking, color: '#06B6D4' },
      { name: 'Energy', value: allocations.energy, color: '#F59E0B' },
      { name: 'Others', value: allocations.others, color: '#EC4899' }
    ],
    instrumentAllocation: [
      { name: 'Stocks', value: 68, color: '#06B6D4' },
      { name: 'Mutual Funds', value: 20, color: '#8B5CF6' },
      { name: 'Bonds', value: 8, color: '#10B981' },
      { name: 'Cash', value: 4, color: '#6B7280' }
    ]
  };

  const projectionChart = [
    { year: '1 Year', current: baseProjections.year1, new: projections.year1 },
    { year: '5 Years', current: baseProjections.year5, new: projections.year5 },
    { year: '10 Years', current: baseProjections.year10, new: projections.year10 }
  ];

  const brokers = [
    {
      id: "zerodha",
      name: "Zerodha",
      icon: "🚀",
      description: "India's leading stock broker with zero brokerage",
      features: ["Zero Brokerage", "Margin Trading", "Algo Trading"],
      color: "from-blue-500 to-cyan-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0E021A] via-[#1A093E] to-[#120829]" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* Header */}
      <header className="border-b border-purple-500/20 bg-gradient-to-r from-purple-900/20 to-blue-900/20 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="text-gray-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex items-center gap-2">
            <LinkIcon className="w-5 h-5 text-cyan-400" />
            <span className="font-bold">Connect Your Broker</span>
          </div>
          <div className="w-20" />
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4">
            Connect Your <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Broker Account</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Sync with your preferred broker to enable automated portfolio analysis and real-time trading signals
          </p>
        </motion.div>

        {/* Zerodha Broker Card - Large & Centered */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="w-full max-w-md">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative rounded-2xl p-12 transition-all duration-300 bg-gradient-to-br from-cyan-500/30 to-blue-500/30 border-2 border-cyan-400/80 shadow-2xl shadow-cyan-500/20"
            >
              {/* Animated background glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-transparent animate-pulse" />
              
              <div className="relative z-10 text-center space-y-4">
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="mb-4 flex justify-center"
                >
                  <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-2xl shadow-orange-500/50">
                    <span className="text-9xl font-black text-white drop-shadow-lg">Z</span>
                  </div>
                </motion.div>
                
                <h2 className="text-5xl font-black text-white">Zerodha</h2>
                <p className="text-xl font-semibold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                  India's Leading Stock Broker
                </p>
                
                <div className="pt-4 pb-2">
                  <p className="text-gray-300 text-sm mb-4">{brokers[0].description}</p>
                  <div className="space-y-2">
                    {brokers[0].features.map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + i * 0.1 }}
                        className="flex items-center gap-3 text-gray-300"
                      >
                        <div className="w-2 h-2 rounded-full bg-cyan-400" />
                        <span className="text-sm font-medium">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 pt-4">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-xs text-cyan-400 font-semibold">Connected</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Connection Instructions */}
        {/* Portfolio Overview */}
        {selectedBroker && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Your Portfolio Overview</h2>
            
            {/* Portfolio Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/30">
                <p className="text-gray-400 text-sm mb-2">Total Portfolio Value</p>
                <p className="text-3xl font-bold text-cyan-400">₹{(portfolioData.totalValue / 100000).toFixed(2)}L</p>
                <p className="text-xs text-gray-500 mt-2">Last updated: Today</p>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="p-6 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30">
                <p className="text-gray-400 text-sm mb-2">Total Invested</p>
                <p className="text-3xl font-bold text-purple-400">₹{(portfolioData.invested / 100000).toFixed(2)}L</p>
                <p className="text-xs text-gray-500 mt-2">Across 4 holdings</p>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="p-6 rounded-lg bg-gradient-to-br from-emerald-500/20 to-green-500/20 border border-emerald-400/30">
                <p className="text-gray-400 text-sm mb-2">Total Returns</p>
                <p className="text-3xl font-bold text-emerald-400">₹{(portfolioData.returns / 1000).toFixed(0)}K</p>
                <p className="text-xs text-emerald-300 mt-2">+{portfolioData.returnPercent}% YTD</p>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="p-6 rounded-lg bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-400/30">
                <p className="text-gray-400 text-sm mb-2">Risk Level</p>
                <p className="text-3xl font-bold text-orange-400">Medium</p>
                <p className="text-xs text-gray-500 mt-2">Well balanced</p>
              </motion.div>
            </div>

            {/* Holdings Table */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="bg-white/5 border border-white/10 rounded-lg overflow-hidden mb-8">
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-4">📊 Current Holdings</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-3 text-gray-400 font-semibold">Symbol</th>
                        <th className="text-left py-3 text-gray-400 font-semibold">Company</th>
                        <th className="text-right py-3 text-gray-400 font-semibold">Shares</th>
                        <th className="text-right py-3 text-gray-400 font-semibold">Price</th>
                        <th className="text-right py-3 text-gray-400 font-semibold">Value</th>
                        <th className="text-right py-3 text-gray-400 font-semibold">Allocation</th>
                        <th className="text-right py-3 text-gray-400 font-semibold">Change</th>
                      </tr>
                    </thead>
                    <tbody>
                      {portfolioData.holdings.map((holding, idx) => (
                        <tr key={idx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="py-3 text-cyan-400 font-semibold">{holding.symbol}</td>
                          <td className="py-3 text-gray-300">{holding.company}</td>
                          <td className="py-3 text-right text-gray-300">{holding.shares}</td>
                          <td className="py-3 text-right text-gray-300">₹{holding.price.toLocaleString()}</td>
                          <td className="py-3 text-right text-white font-semibold">₹{holding.value.toLocaleString()}</td>
                          <td className="py-3 text-right">
                            <span className="px-2 py-1 rounded-full bg-purple-500/30 text-purple-300 text-xs">{holding.allocation}%</span>
                          </td>
                          <td className={`py-3 text-right font-semibold ${holding.change >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {holding.change >= 0 ? '+' : ''}{holding.change}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>

            {/* FMCG & Pharma Analysis Section */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mb-8 bg-gradient-to-br from-emerald-500/10 to-pink-500/10 border border-emerald-400/30 rounded-lg p-8">
              <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                <span className="text-4xl">🏪</span> FMCG & Pharma Market Analysis
              </h2>

              {/* Current Allocation Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* FMCG Card */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.65 }} className="p-6 rounded-lg bg-gradient-to-br from-orange-500/20 to-yellow-500/20 border border-orange-400/30 relative overflow-hidden">
                  <div className="absolute top-0 right-0 text-6xl opacity-20">🛒</div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-orange-300 mb-2">🛒 FMCG Sector</h3>
                        <p className="text-gray-300 text-sm">Fast-Moving Consumer Goods</p>
                      </div>
                      <span className="text-3xl">😊</span>
                    </div>
                    <div className="space-y-3 mt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Current Allocation</span>
                        <span className="text-2xl font-bold text-orange-400">₹75,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Portfolio %</span>
                        <span className="text-lg font-semibold text-orange-400">17.6%</span>
                      </div>
                      <div className="pt-2 border-t border-orange-400/20">
                        <p className="text-sm text-gray-400 mb-2">Holdings: Nestlé, ITC, Britannia</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Pharma Card */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 }} className="p-6 rounded-lg bg-gradient-to-br from-pink-500/20 to-red-500/20 border border-pink-400/30 relative overflow-hidden">
                  <div className="absolute top-0 right-0 text-6xl opacity-20">💊</div>
                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-pink-300 mb-2">💊 Pharma Sector</h3>
                        <p className="text-gray-300 text-sm">Pharmaceutical & Healthcare</p>
                      </div>
                      <span className="text-3xl">🤑</span>
                    </div>
                    <div className="space-y-3 mt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Current Allocation</span>
                        <span className="text-2xl font-bold text-pink-400">₹94,500</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-300">Portfolio %</span>
                        <span className="text-lg font-semibold text-pink-400">22.2%</span>
                      </div>
                      <div className="pt-2 border-t border-pink-400/20">
                        <p className="text-sm text-gray-400 mb-2">Holdings: Cipla, Sun Pharma, Dr. Reddy's</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Market Analysis with Emotions */}
              <div className="space-y-4 mb-8">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  📊 Market Sentiment Analysis
                </h3>
                
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }} className="p-4 rounded-lg bg-white/5 border border-emerald-400/30 hover:border-emerald-400/60 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-semibold flex items-center gap-2">
                      <span className="text-2xl">📈</span> FMCG Growth Trend
                    </span>
                    <span className="text-emerald-400 font-bold">+8.5% YoY</span>
                  </div>
                  <p className="text-gray-400 text-sm">Consumer spending stable • Inflation impact minimal • Strong demand recovery 😊</p>
                  <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-orange-500 to-yellow-500 h-2 rounded-full" style={{ width: '72%' }} />
                  </div>
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="p-4 rounded-lg bg-white/5 border border-pink-400/30 hover:border-pink-400/60 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-semibold flex items-center gap-2">
                      <span className="text-2xl">💰</span> Pharma Opportunity
                    </span>
                    <span className="text-pink-400 font-bold">+12.3% YoY</span>
                  </div>
                  <p className="text-gray-400 text-sm">Healthcare demand rising • Aging population • Export growth strong 🤑</p>
                  <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-pink-500 to-red-500 h-2 rounded-full" style={{ width: '85%' }} />
                  </div>
                </motion.div>
              </div>

              {/* Growth Projections */}
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-4">📈 5-Year Projection with Emotions</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }} className="p-4 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-400/30">
                    <p className="text-sm text-gray-300 mb-1">Current Value (Both)</p>
                    <p className="text-2xl font-bold text-cyan-400">₹1.69L</p>
                    <p className="text-xs text-gray-400 mt-1">Your investment today</p>
                  </motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="p-4 rounded-lg bg-gradient-to-br from-emerald-500/20 to-green-500/20 border border-emerald-400/30">
                    <p className="text-sm text-gray-300 mb-1">5-Year Projection</p>
                    <p className="text-2xl font-bold text-emerald-400">₹3.24L</p>
                    <p className="text-xs text-emerald-300 mt-1">+92% growth 😊📈</p>
                  </motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95 }} className="p-4 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30">
                    <p className="text-sm text-gray-300 mb-1">Expected Gain</p>
                    <p className="text-2xl font-bold text-purple-400">₹1.55L</p>
                    <p className="text-xs text-purple-300 mt-1">Passive wealth creation 🤑</p>
                  </motion.div>
                </div>
              </div>

              {/* Emotional Journey Timeline */}
              <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 rounded-lg p-6">
                <h3 className="text-lg font-bold text-white mb-4">🎭 Your Investment Emotional Journey</h3>
                <div className="space-y-3">
                  <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }} className="flex items-center gap-4 p-3 rounded-lg bg-white/5">
                    <span className="text-3xl">😐</span>
                    <div>
                      <p className="font-semibold text-gray-300">Today (Starting)</p>
                      <p className="text-xs text-gray-400">Neutral, building foundation with FMCG + Pharma</p>
                    </div>
                  </motion.div>
                  <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.05 }} className="flex items-center gap-4 p-3 rounded-lg bg-white/5">
                    <span className="text-3xl">😊</span>
                    <div>
                      <p className="font-semibold text-gray-300">Year 1-2 (Confidence Building)</p>
                      <p className="text-xs text-gray-400">Seeing steady returns, feeling positive about market</p>
                    </div>
                  </motion.div>
                  <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1 }} className="flex items-center gap-4 p-3 rounded-lg bg-white/5">
                    <span className="text-3xl">🤑</span>
                    <div>
                      <p className="font-semibold text-gray-300">Year 3-5 (Wealth Creation)</p>
                      <p className="text-xs text-gray-400">Compound gains kicking in, portfolio doubling</p>
                    </div>
                  </motion.div>
                  <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.15 }} className="flex items-center gap-4 p-3 rounded-lg bg-white/5">
                    <span className="text-3xl">💪</span>
                    <div>
                      <p className="font-semibold text-gray-300">Long-term (Mastery)</p>
                      <p className="text-xs text-gray-400">Emotional control achieved, beating the market consistently</p>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Reallocation Button */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="mb-8">
              <Button
                onClick={handleReallocateClick}
                disabled={isAnalyzing}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-4 text-lg"
              >
                {isAnalyzing ? "🤖 Analyzing Your Portfolio..." : "💫 Reallocate Now - Optimize Your Returns"}
              </Button>
            </motion.div>

            {/* AI Analysis Loading Screen */}
            {isAnalyzing && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="mb-8 relative group"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-3xl opacity-40 blur-2xl animate-pulse" />
                <div className="relative bg-gradient-to-br from-purple-500/20 to-blue-500/20 border-2 border-cyan-400/60 rounded-3xl p-12 text-center">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center"
                  >
                    <span className="text-3xl">🤖</span>
                  </motion.div>
                  
                  <h3 className="text-3xl font-bold mb-3 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                    Agent is Analyzing
                  </h3>
                  
                  <p className="text-lg text-gray-300 mb-6">
                    Optimizing your portfolio allocation...
                  </p>

                  {/* Animated dots */}
                  <div className="flex justify-center gap-2">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ opacity: [0.4, 1, 0.4], y: [0, -8, 0] }}
                        transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity }}
                        className="w-3 h-3 rounded-full bg-cyan-400"
                      />
                    ))}
                  </div>

                  {/* Status text */}
                  <motion.p 
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-sm text-cyan-300 mt-6"
                  >
                    Calculating optimal sector allocation • Projecting returns • Analyzing risk metrics
                  </motion.p>
                </div>
              </motion.div>
            )}

            {/* Reallocation Panel */}
            {showReallocation && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-400/30 rounded-lg p-6 mb-8">
                <h3 className="text-xl font-bold text-white mb-6">📊 Adjust Sector Allocation</h3>
                
                {/* Sliders for Allocation */}
                <div className="space-y-4 mb-8">
                  {[
                    { label: 'IT Services', key: 'it', color: 'from-purple-500' },
                    { label: 'Banking', key: 'banking', color: 'from-cyan-500' },
                    { label: 'Energy', key: 'energy', color: 'from-orange-500' },
                    { label: 'Others', key: 'others', color: 'from-pink-500' }
                  ].map((sector) => (
                    <div key={sector.key} className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm font-semibold text-gray-300">{sector.label}</span>
                        <span className="text-sm font-bold text-cyan-400">{allocations[sector.key as keyof typeof allocations]}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={allocations[sector.key as keyof typeof allocations]}
                        onChange={(e) => {
                          const newVal = parseInt(e.target.value);
                          const total = Object.values(allocations).reduce((a, b) => a + b, 0) - allocations[sector.key as keyof typeof allocations] + newVal;
                          if (total <= 100) {
                            setAllocations({ ...allocations, [sector.key]: newVal });
                          }
                        }}
                        className="w-full h-2 rounded-full accent-cyan-500"
                      />
                      <div className="h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rounded-full opacity-50" />
                    </div>
                  ))}
                  <div className="text-xs text-gray-400 mt-2">Total: {Object.values(allocations).reduce((a, b) => a + b, 0)}%</div>
                </div>

                {/* Projected Returns */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 rounded-lg bg-emerald-500/20 border border-emerald-400/30">
                    <p className="text-xs text-gray-400 mb-1">1 Year Return</p>
                    <p className="text-2xl font-bold text-emerald-400">₹{(projections.year1 / 100000).toFixed(2)}L</p>
                    <p className={`text-xs mt-1 ${projections.year1 > baseProjections.year1 ? 'text-green-400' : 'text-red-400'}`}>
                      {projections.year1 > baseProjections.year1 ? '+' : ''}{((projections.year1 - baseProjections.year1) / 1000).toFixed(0)}K vs current
                    </p>
                  </motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="p-4 rounded-lg bg-blue-500/20 border border-blue-400/30">
                    <p className="text-xs text-gray-400 mb-1">5 Year Return</p>
                    <p className="text-2xl font-bold text-blue-400">₹{(projections.year5 / 100000).toFixed(2)}L</p>
                    <p className={`text-xs mt-1 ${projections.year5 > baseProjections.year5 ? 'text-green-400' : 'text-red-400'}`}>
                      {projections.year5 > baseProjections.year5 ? '+' : ''}{((projections.year5 - baseProjections.year5) / 100000).toFixed(1)}L vs current
                    </p>
                  </motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="p-4 rounded-lg bg-purple-500/20 border border-purple-400/30">
                    <p className="text-xs text-gray-400 mb-1">10 Year Return</p>
                    <p className="text-2xl font-bold text-purple-400">₹{(projections.year10 / 100000).toFixed(2)}L</p>
                    <p className={`text-xs mt-1 ${projections.year10 > baseProjections.year10 ? 'text-green-400' : 'text-red-400'}`}>
                      {projections.year10 > baseProjections.year10 ? '+' : ''}{((projections.year10 - baseProjections.year10) / 100000).toFixed(1)}L vs current
                    </p>
                  </motion.div>
                </div>

                {/* Projection Chart */}
                <div className="bg-white/5 border border-white/10 rounded-lg p-4 mb-6">
                  <p className="text-sm font-semibold text-white mb-4">📈 Return Projections</p>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={projectionChart}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#8B5CF6" />
                        <XAxis dataKey="year" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                        <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                        <Tooltip contentStyle={{ backgroundColor: '#1A093E', border: '1px solid #8B5CF6' }} formatter={(value: any) => `₹${(value / 100000).toFixed(2)}L`} />
                        <Legend />
                        <Line type="monotone" dataKey="current" stroke="#06B6D4" strokeWidth={2} name="Current Allocation" />
                        <Line type="monotone" dataKey="new" stroke="#10B981" strokeWidth={2} name="New Allocation" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button className="flex-1 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-semibold">
                    ✓ Apply Reallocation
                  </Button>
                  <Button onClick={() => setShowReallocation(false)} variant="outline" className="flex-1">
                    Cancel
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Allocation Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="bg-white/5 border border-white/10 rounded-lg p-6">
                <h3 className="text-lg font-bold text-white mb-4">🎯 Sector Allocation</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={portfolioData.sectorAllocation} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" label={{ fontSize: 12, fill: '#D1D5DB' }}>
                        {portfolioData.sectorAllocation.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 space-y-2">
                  {portfolioData.sectorAllocation.map((sector, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-gray-300">{sector.name}</span>
                      <span className="text-white font-semibold">{sector.value}%</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="bg-white/5 border border-white/10 rounded-lg p-6">
                <h3 className="text-lg font-bold text-white mb-4">💼 Instrument Allocation</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={portfolioData.instrumentAllocation}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#8B5CF6" />
                      <XAxis dataKey="name" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                      <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                      <Tooltip contentStyle={{ backgroundColor: '#1A093E', border: '1px solid #8B5CF6' }} />
                      <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                        {portfolioData.instrumentAllocation.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 space-y-2">
                  {portfolioData.instrumentAllocation.map((instrument, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-gray-300">{instrument.name}</span>
                      <span className="text-white font-semibold">{instrument.value}%</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Connection Instructions */}
        {selectedBroker && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-400/30 rounded-lg p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              Connect {brokers.find(b => b.id === selectedBroker)?.name}
            </h2>
            
            <div className="space-y-6">
              {/* Step 1 */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">1</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Download {brokers.find(b => b.id === selectedBroker)?.name} App</h3>
                  <p className="text-gray-400">Download the official {brokers.find(b => b.id === selectedBroker)?.name} mobile app or visit their website</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">2</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Generate API Credentials</h3>
                  <p className="text-gray-400">Navigate to Settings → API and generate your API key and secret</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold">3</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Paste Credentials Below</h3>
                  <p className="text-gray-400">Enter your API credentials in the form below to authorize A.I.R. to access your portfolio</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Connection Form */}
        {selectedBroker && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 border border-white/10 rounded-lg p-8 max-w-2xl"
          >
            <h3 className="text-xl font-bold text-white mb-6">API Credentials</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">API Key</label>
                <input
                  type="password"
                  placeholder="Enter your API key"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">API Secret</label>
                <input
                  type="password"
                  placeholder="Enter your API secret"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <Button className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold py-3">
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Authorize Connection
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setSelectedBroker(null)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>

            {/* Security Notice */}
            <div className="mt-6 p-4 rounded-lg bg-blue-500/10 border border-blue-400/30">
              <div className="flex gap-2">
                <Shield className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-300">
                  Your credentials are encrypted and never stored in plain text. A.I.R. only reads your portfolio data and never initiates trades without explicit approval.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Why Connect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Benefits of Connecting</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: TrendingUp,
                title: "Real-Time Portfolio Sync",
                description: "Automatically sync your holdings and track performance in real-time"
              },
              {
                icon: Zap,
                title: "AI-Powered Insights",
                description: "Get intelligent recommendations based on your actual portfolio and emotions"
              },
              {
                icon: Shield,
                title: "Risk Management",
                description: "Receive alerts and recommendations to manage emotional trading mistakes"
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + idx * 0.1 }}
                className="p-6 bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-purple-400/30 rounded-lg"
              >
                <item.icon className="w-8 h-8 text-cyan-400 mb-3" />
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
