import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import {
  Menu, X, Brain, Zap, TrendingUp, Shield, BarChart3, Lightbulb, ArrowRight,
  Rocket, AlertCircle, Smartphone, Lock, Activity, Megaphone, Cpu, Settings,
  CheckCircle2, AlertTriangle, Target, PieChart, Gauge, MessageSquare, 
  Heart, Flame, Layers, Gem, Home, Zap as ZapIcon, DollarSign, Globe, Search
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedCandlestickChart from "@/components/AnimatedCandlestickChart";
import EmotionReactionGraph from "@/components/EmotionReactionGraph";
import NeuralNetworkViz from "@/components/NeuralNetworkViz";
import CandlestickGrowth from "@/components/CandlestickGrowth";
import PortfolioAllocationViz from "@/components/PortfolioAllocationViz";
import PromptAnimation from "@/components/PromptAnimation";
import PortfolioDashboardComparison from "@/components/PortfolioDashboardComparison";
import AIRFeatureBreakdown from "@/components/AIRFeatureBreakdown";
import SpinningMarketChart from "@/components/SpinningMarketChart";
import { ZerodhaLogo, UpstoxLogo, AngelOneLogo } from "@/components/BrokerLogos";

export default function AIRLanding() {
  const [, setLocation] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="min-h-screen text-white" style={{ fontFamily: "'Poppins', sans-serif" }}>
      {/* ============ NAVBAR ============ */}
      <motion.nav
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm border-b"
        style={{
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          borderColor: "rgba(255, 255, 255, 0.1)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <motion.div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setLocation("/")}
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <span className="text-base font-bold">A.I.R.</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {[
              { label: "Go Planner", href: "/planner", external: false },
              { label: "My Emotion", href: "/emotional-dna", external: false },
              { label: "Market Emotion", href: "/market", external: false },
            ].map((item) => 
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm transition"
                  style={{ color: "rgba(255, 255, 255, 0.7)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255, 255, 255, 0.7)")}
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.label}
                  onClick={() => setLocation(item.href)}
                  className="text-sm transition"
                  style={{ color: "rgba(255, 255, 255, 0.7)" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255, 255, 255, 0.7)")}
                >
                  {item.label}
                </button>
              )
            )}
          </div>

          <div className="flex items-center gap-4">
            <Button
              onClick={() => setLocation("/planner")}
              className="hidden sm:flex px-6 py-2 text-sm font-medium text-black rounded-full transition hover:shadow-lg"
              style={{
                backgroundColor: "white",
                background: "linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)",
              }}
            >
              Start for Free
            </Button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="md:hidden border-t py-4 px-6"
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.8)",
              borderColor: "rgba(255, 255, 255, 0.1)",
            }}
          >
            <div className="space-y-4">
              {[
                { label: "Go Planner", href: "/planner", external: false },
                { label: "My Emotion", href: "/emotional-dna", external: false },
                { label: "Market Emotion", href: "/market", external: false },
              ].map((item) => 
                item.external ? (
                  <a key={item.label} href={item.href} className="block text-sm" style={{ color: "rgba(255, 255, 255, 0.7)" }}>
                    {item.label}
                  </a>
                ) : (
                  <button key={item.label} onClick={() => setLocation(item.href)} className="block text-sm w-full text-left" style={{ color: "rgba(255, 255, 255, 0.7)" }}>
                    {item.label}
                  </button>
                )
              )}
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* ============ SECTION 1: HERO ============ */}
      <section
        className="min-h-screen w-full pt-20 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 flex flex-col items-center justify-center"
        style={{
          background: "linear-gradient(180deg, #0E021A 0%, #1A093E 50%, #120829 100%)",
          backgroundAttachment: "fixed",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-4xl text-center mb-16"
        >
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            style={{ color: "white", fontWeight: 600, letterSpacing: "-0.02em" }}
          >
            Invest Smarter. Stay Emotionless.
          </h1>

          <p
            className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto"
            style={{ color: "#B8B4C5", fontWeight: 400, letterSpacing: "0.3px" }}
          >
            A.I.R - The emotion-intelligent wealth autopilot that monitors your psychology and protects your portfolio in real-time
          </p>

          <motion.button
            onClick={() => setLocation("/planner")}
            className="px-8 py-3 rounded-full text-white font-semibold text-base transition-all"
            style={{
              background: "linear-gradient(90deg, #8B5CF6 0%, #3B82F6 100%)",
              boxShadow: "0 0 30px rgba(139, 92, 246, 0.3)",
            }}
            whileHover={{
              boxShadow: "0 0 50px rgba(139, 92, 246, 0.6)",
              scale: 1.05,
            }}
            whileTap={{ scale: 0.95 }}
          >
            Try A.I.R Agent Now
          </motion.button>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 w-full max-w-2xl mx-auto"
          >
            <div
              className="flex items-center gap-3 px-6 py-4 rounded-full border transition-all hover:border-blue-400 focus-within:border-blue-400"
              style={{
                backgroundColor: "rgba(20, 15, 40, 0.6)",
                borderColor: "rgba(139, 92, 246, 0.5)",
                boxShadow: "0 0 20px rgba(139, 92, 246, 0.1)",
              }}
            >
              <Search className="w-5 h-5 text-purple-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search companies, sectors, or strategies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    // Navigate to company page with search query
                    const companyKey = searchQuery.trim().toLowerCase().replace(/\s+/g, '');
                    setLocation(`/company/${companyKey}`);
                  }
                }}
                className="w-full bg-transparent text-white placeholder-gray-500 outline-none text-sm sm:text-base"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              />
            </div>
            <p className="text-xs sm:text-sm text-gray-500 mt-3 text-center">
              Try searching: "TCS", "Tech Stocks", "FOMO Strategy"
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full max-w-5xl"
        >
          <div
            className="w-full rounded-2xl overflow-hidden border flex items-center justify-center text-center transition-all"
            style={{
              backgroundColor: "#0D0D12",
              borderColor: "rgba(255, 255, 255, 0.1)",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5), inset 0 0 60px rgba(139, 92, 246, 0.05)",
            }}
          >
            <video
              src="/videos/AirvIDEO.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-auto rounded-2xl"
              style={{
                backgroundColor: "#0D0D12",
                display: "block"
              }}
            />
          </div>
        </motion.div>
      </section>

      {/* ============ SECTION 2: WHAT IS A.I.R ============ */}
      <section
        className="py-24 px-4 sm:px-6"
        style={{ background: "linear-gradient(180deg, #0A0015 0%, #120829 100%)" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-sm uppercase tracking-widest text-blue-400 mb-4">AUTONOMOUS INVESTMENT REAGENT</p>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">What is A.I.R?</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A.I.R combines psychological analysis with real-time market data to detect emotional biases and automatically optimize your portfolio before poor decisions cost you money.
            </p>
          </motion.div>

          {/* Feature Breakdown with Icons and Charts */}
          <AIRFeatureBreakdown />

          {/* Before/After Dashboard Comparison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <PortfolioDashboardComparison />
          </motion.div>
        </div>
      </section>

      {/* ============ SECTION 3: THE A.I.R. BRAIN ============ */}
      <section
        className="py-16 sm:py-24 px-4 sm:px-6 border-t relative overflow-hidden"
        style={{
          background: "linear-gradient(180deg, #120829 0%, #1A093E 100%)",
          borderColor: "rgba(255, 255, 255, 0.1)"
        }}
      >
        {/* Animated Background - Pulsing Waves */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={`pulse-${i}`}
              className="absolute rounded-full border-2"
              style={{
                borderColor: i % 2 === 0 ? "rgba(108,99,255,0.15)" : "rgba(0,245,160,0.15)",
                width: "300px",
                height: "300px",
              }}
              animate={{
                scale: [1, 3.5, 1],
                opacity: [0.6, 0, 0.6],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                delay: i * 1.5,
                ease: "easeOut",
              }}
            />
          ))}
        </div>

        {/* Neural Wave Lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`wave-${i}`}
              className="absolute h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
              style={{
                width: "150%",
                left: "-25%",
                top: `${15 + i * 18}%`,
              }}
              animate={{
                x: ["-100%", "100%"],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: 9 + i * 2,
                repeat: Infinity,
                delay: i * 1.5,
                ease: "linear",
              }}
            />
          ))}
        </div>

        {/* Floating Icon Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute"
            style={{ top: "20%", right: "8%" }}
            animate={{ 
              y: [0, 20, 0], 
              rotate: [0, 8, -8, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          >
            <TrendingUp className="w-8 h-8 text-blue-400/50" />
          </motion.div>
          
          <motion.div
            className="absolute"
            style={{ top: "35%", left: "6%" }}
            animate={{ 
              y: [0, -18, 0], 
              rotate: [0, -7, 7, 0],
              opacity: [0.25, 0.5, 0.25]
            }}
            transition={{ repeat: Infinity, duration: 7, delay: 0.5, ease: "easeInOut" }}
          >
            <BarChart3 className="w-9 h-9 text-purple-400/50" />
          </motion.div>
          
          <motion.div
            className="absolute"
            style={{ top: "55%", right: "12%" }}
            animate={{ 
              y: [0, 15, 0], 
              rotate: [0, 12, -12, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ repeat: Infinity, duration: 5.5, delay: 1, ease: "easeInOut" }}
          >
            <Brain className="w-8 h-8 text-cyan-400/50" />
          </motion.div>
          
          <motion.div
            className="absolute"
            style={{ top: "70%", left: "10%" }}
            animate={{ 
              y: [0, -12, 0], 
              scale: [1, 1.1, 1],
              opacity: [0.25, 0.5, 0.25]
            }}
            transition={{ repeat: Infinity, duration: 6.5, delay: 1.5, ease: "easeInOut" }}
          >
            <DollarSign className="w-7 h-7 text-green-400/50" />
          </motion.div>
          
          <motion.div
            className="absolute"
            style={{ top: "25%", left: "18%" }}
            animate={{ 
              y: [0, 10, 0], 
              rotate: [0, -6, 6, 0],
              opacity: [0.2, 0.45, 0.2]
            }}
            transition={{ repeat: Infinity, duration: 8, delay: 2, ease: "easeInOut" }}
          >
            <Globe className="w-6 h-6 text-blue-400/40" />
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl sm:text-5xl font-bold text-center mb-16"
          >
            The A.I.R. Brain System
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Left: Emotion Input */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl border"
              style={{
                backgroundColor: "rgba(139, 92, 246, 0.1)",
                borderColor: "rgba(139, 92, 246, 0.3)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <AlertTriangle className="w-8 h-8 text-red-400" />
                <h3 className="text-2xl font-bold">Emotion Input</h3>
              </div>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <p className="text-sm text-red-200">Fear</p>
                </div>
                <div className="p-3 rounded-lg bg-purple-500/20 border border-purple-500/30 flex items-center gap-2">
                  <Flame className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <p className="text-sm text-purple-200">FOMO</p>
                </div>
                <div className="p-3 rounded-lg bg-yellow-500/20 border border-yellow-500/30 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  <p className="text-sm text-yellow-200">Anger</p>
                </div>
                <div className="p-3 rounded-lg bg-green-500/20 border border-green-500/30 flex items-center gap-2">
                  <Heart className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <p className="text-sm text-green-200">Greed</p>
                </div>
              </div>
            </motion.div>

            {/* Center: Brain Visualization */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="p-4 rounded-2xl border relative overflow-hidden"
              style={{
                backgroundColor: "rgba(59, 130, 246, 0.05)",
                borderColor: "rgba(59, 130, 246, 0.3)",
              }}
            >
              {/* Neural Wave Lines Background */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={`wave-${i}`}
                    className="absolute h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"
                    style={{
                      width: "150%",
                      left: "-25%",
                      top: `${20 + i * 20}%`,
                    }}
                    animate={{
                      x: ["-100%", "100%"],
                      opacity: [0, 0.8, 0],
                    }}
                    transition={{
                      duration: 8 + i * 1.5,
                      repeat: Infinity,
                      delay: i * 1.2,
                      ease: "linear",
                    }}
                  />
                ))}
              </div>
              <div className="relative z-10">
                <NeuralNetworkViz />
                <p className="text-center text-sm text-gray-300 mt-4">Neural Processing Network</p>
              </div>
            </motion.div>

            {/* Right: Market Output */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl border"
              style={{
                backgroundColor: "rgba(34, 197, 94, 0.1)",
                borderColor: "rgba(34, 197, 94, 0.3)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <TrendingUp className="w-8 h-8 text-green-400" />
                <h3 className="text-2xl font-bold">Market Output</h3>
              </div>
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-green-500/20 border border-green-500/30 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <p className="text-sm text-green-200">Price Signals</p>
                </div>
                <div className="p-3 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-blue-400 flex-shrink-0" />
                  <p className="text-sm text-blue-200">Volatility</p>
                </div>
                <div className="p-3 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <p className="text-sm text-cyan-200">Sentiment</p>
                </div>
                <div className="p-3 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                  <p className="text-sm text-indigo-200">Macro Trends</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Three Feature Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: "Emotion Detection",
                desc: "Reads fear, greed, risk impulses from behavior patterns",
                color: "from-red-500/20 to-red-500/5"
              },
              {
                icon: BarChart3,
                title: "Market Decoding",
                desc: "Understands macro trends, news impact, global markets, sector flows",
                color: "from-blue-500/20 to-blue-500/5"
              },
              {
                icon: Target,
                title: "Portfolio Optimization",
                desc: "Automatic rebalancing using psychological + financial signals",
                color: "from-green-500/20 to-green-500/5"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-8 rounded-xl border backdrop-blur"
                style={{
                  background: `linear-gradient(135deg, ${feature.color})`,
                  borderColor: "rgba(255, 255, 255, 0.1)",
                }}
              >
                <feature.icon className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SECTION 4: LIVE MARKET EMOTION BOARD ============ */}
      <section
        className="py-24 px-4 sm:px-6 border-t"
        style={{
          background: "linear-gradient(180deg, #1A093E 0%, #0E021A 100%)",
          borderColor: "rgba(255, 255, 255, 0.1)"
        }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl sm:text-5xl font-bold text-center mb-16"
          >
            Live Market Emotion Board
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              { sector: "Tech", icon: Rocket, mood: "Optimistic", color: "#60A5FA", bgColor: "rgba(96, 165, 250, 0.15)", borderColor: "rgba(96, 165, 250, 0.4)" },
              { sector: "Pharma", icon: TrendingUp, mood: "Bullish", color: "#34D399", bgColor: "rgba(52, 211, 153, 0.15)", borderColor: "rgba(52, 211, 153, 0.4)" },
              { sector: "Auto", icon: AlertTriangle, mood: "Cautious", color: "#FBBF24", bgColor: "rgba(251, 191, 36, 0.15)", borderColor: "rgba(251, 191, 36, 0.4)" },
              { sector: "Energy", icon: ZapIcon, mood: "Volatile", color: "#FF6B6B", bgColor: "rgba(255, 107, 107, 0.15)", borderColor: "rgba(255, 107, 107, 0.4)" },
              { sector: "Finance", icon: Gem, mood: "Stable", color: "#A78BFA", bgColor: "rgba(167, 139, 250, 0.15)", borderColor: "rgba(167, 139, 250, 0.4)" },
              { sector: "Real Estate", icon: Home, mood: "Recovering", color: "#F97316", bgColor: "rgba(249, 115, 22, 0.15)", borderColor: "rgba(249, 115, 22, 0.4)" },
            ].map((item, i) => {
              const IconComponent = item.icon;
              return (
              <motion.div
                key={i}
                variants={itemVariants}
                className="p-6 rounded-2xl border backdrop-blur cursor-pointer transition-all hover:scale-105 hover:shadow-lg"
                style={{
                  backgroundColor: item.bgColor,
                  borderColor: item.borderColor,
                  boxShadow: `0 0 20px ${item.color}20`
                }}
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <IconComponent className="w-12 h-12 mb-4" style={{ color: item.color }} />
                </motion.div>
                <h3 className="text-xl font-bold mb-2 text-white">{item.sector}</h3>
                <motion.span 
                  className="inline-block px-3 py-1 rounded-full text-xs font-semibold"
                  style={{
                    backgroundColor: `${item.color}20`,
                    color: item.color,
                    border: `1px solid ${item.color}40`
                  }}
                >
                  {item.mood}
                </motion.span>
                <motion.div
                  animate={{ width: ["0%", "100%"] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="mt-4 h-1 rounded-full"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${item.color}, transparent)`
                  }}
                />
              </motion.div>
            );
            })}
          </motion.div>
        </div>
      </section>

      {/* ============ SECTION 5: WHY A.I.R ============ */}
      <section
        className="py-24 px-4 sm:px-6 border-t"
        style={{
          background: "linear-gradient(180deg, #0E021A 0%, #1A093E 100%)",
          borderColor: "rgba(255, 255, 255, 0.1)"
        }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl sm:text-5xl font-bold text-center mb-16"
          >
            Why A.I.R?
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                problem: "People panic & sell too early",
                detail: "Emotional selling at market lows costs 40% of returns",
                icon: AlertTriangle,
                color: "text-red-400"
              },
              {
                problem: "Buy too much in greed",
                detail: "Overexposure during peaks leads to portfolio imbalance",
                icon: Megaphone,
                color: "text-yellow-400"
              },
              {
                problem: "Freeze during opportunity",
                detail: "Missed buying opportunities due to fear paralysis",
                icon: Lock,
                color: "text-blue-400"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-8 rounded-xl border"
                style={{
                  backgroundColor: "rgba(139, 92, 246, 0.05)",
                  borderColor: "rgba(255, 255, 255, 0.1)",
                }}
              >
                <item.icon className={`w-12 h-12 mb-4 ${item.color}`} />
                <h3 className="text-xl font-bold mb-3">{item.problem}</h3>
                <p className="text-gray-400">{item.detail}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16 p-8 rounded-xl border text-center"
            style={{
              background: "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)",
              borderColor: "rgba(139, 92, 246, 0.4)",
            }}
          >
            <h3 className="text-2xl font-bold mb-4">A.I.R Predicts Human Behavior & Corrects It Automatically</h3>
            <p className="text-gray-300 text-lg">Real-time emotional pattern recognition + autonomous portfolio rebalancing = Better returns</p>
          </motion.div>
        </div>
      </section>

      {/* ============ SECTION 7: AI AGENT PREVIEW ============ */}
      <section
        className="py-24 px-4 sm:px-6 border-t"
        style={{
          background: "linear-gradient(180deg, #0E021A 0%, #1A093E 100%)",
          borderColor: "rgba(255, 255, 255, 0.1)"
        }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl sm:text-5xl font-bold text-center mb-16"
          >
            Meet Your A.I. Agent
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Chat Interface with Animated Messages */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="p-6 rounded-2xl border overflow-hidden"
              style={{
                backgroundColor: "rgba(13, 13, 18, 0.8)",
                borderColor: "rgba(139, 92, 246, 0.3)",
              }}
            >
              <div className="space-y-4">
                {/* AI Opening Message */}
                <motion.div
                  className="flex gap-3"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0 }}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex-shrink-0 flex items-center justify-center flex-none">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <motion.div 
                    className="bg-blue-600/20 rounded-lg p-3 text-sm text-blue-200 border border-blue-500/30"
                    animate={{ boxShadow: [
                      "0 0 0px rgba(59, 130, 246, 0.3)",
                      "0 0 15px rgba(59, 130, 246, 0.6)",
                      "0 0 0px rgba(59, 130, 246, 0.3)"
                    ]}}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    Hey! I'm A.I.R. Ask me anything about your investments.
                  </motion.div>
                </motion.div>

                {/* User Message Growing In */}
                <motion.div
                  className="flex gap-3 justify-end"
                  initial={{ opacity: 0, scale: 0.6, x: 30 }}
                  whileInView={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3, type: "spring", stiffness: 100 }}
                >
                  <motion.div 
                    className="bg-purple-600/20 rounded-lg p-3 text-sm text-purple-200 border border-purple-500/30 max-w-xs"
                    whileHover={{ scale: 1.05 }}
                  >
                    Analyze TCS today
                  </motion.div>
                </motion.div>

                {/* AI Response Growing In */}
                <motion.div
                  className="flex gap-3"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.6, type: "spring", stiffness: 100 }}
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex-shrink-0 flex items-center justify-center flex-none">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <motion.div 
                    className="bg-blue-600/20 rounded-lg p-3 text-sm text-blue-200 border border-blue-500/30"
                    animate={{ boxShadow: [
                      "0 0 0px rgba(59, 130, 246, 0.3)",
                      "0 0 15px rgba(59, 130, 246, 0.6)",
                      "0 0 0px rgba(59, 130, 246, 0.3)"
                    ]}}
                    transition={{ duration: 2.5, repeat: Infinity }}
                  >
                    TCS is showing strong momentum. Your fear levels were high last week - consider a small allocation.
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>

            {/* Prompts with Animation */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h3 className="text-2xl font-bold mb-6">Popular Questions</h3>
              <PromptAnimation />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ SECTION 8: PORTFOLIO ANALYZER ============ */}
      <section
        className="py-24 px-4 sm:px-6 border-t"
        style={{
          background: "linear-gradient(180deg, #0E021A 0%, #1A093E 100%)",
          borderColor: "rgba(255, 255, 255, 0.1)"
        }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl sm:text-5xl font-bold text-center mb-16"
          >
            Portfolio Analyzer
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {/* Left: Spinning Market Chart */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border p-8"
              style={{
                backgroundColor: "rgba(139, 92, 246, 0.05)",
                borderColor: "rgba(139, 92, 246, 0.3)",
              }}
            >
              <SpinningMarketChart />
            </motion.div>

            {/* Right: Portfolio Allocation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <PortfolioAllocationViz />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ============ SECTION 9: BROKER INTEGRATION ============ */}
      <section
        className="py-24 px-4 sm:px-6 border-t"
        style={{
          background: "linear-gradient(180deg, #1A093E 0%, #0E021A 100%)",
          borderColor: "rgba(255, 255, 255, 0.1)"
        }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl sm:text-5xl font-bold text-center mb-16"
          >
            Connect Your Broker
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { broker: "Zerodha", color: "from-orange-500", Component: ZerodhaLogo },
              { broker: "Upstox", color: "from-blue-500", Component: UpstoxLogo },
              { broker: "AngelOne", color: "from-teal-500", Component: AngelOneLogo }
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="p-8 rounded-xl border cursor-pointer transition-all hover:scale-105"
                style={{
                  background: `linear-gradient(135deg, ${item.color}/20 0%, ${item.color}/5 100%)`,
                  borderColor: "rgba(255, 255, 255, 0.1)",
                }}
              >
                <div className="mb-4">
                  <item.Component />
                </div>
                <h3 className="text-2xl font-bold mb-6">{item.broker}</h3>
                <ul className="space-y-3 text-sm">
                  {["One-click connect", "Portfolio scan", "Emotional analysis", "Asset quality score", "Bias detection"].map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-gray-400">
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============ SECTION 10: AUTOPILOT FEATURE ============ */}
      <section
        className="py-24 px-4 sm:px-6 border-t"
        style={{
          background: "linear-gradient(180deg, #0E021A 0%, #1A093E 100%)",
          borderColor: "rgba(255, 255, 255, 0.1)"
        }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl sm:text-5xl font-bold text-center mb-16"
          >
            Game-Changer: AutoPilot Mode
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {[
                { icon: Activity, title: "Monitors your emotions", desc: "In real-time from behavior patterns" },
                { icon: BarChart3, title: "Monitors market conditions", desc: "Live price, sentiment, macro data" },
                { icon: AlertCircle, title: "Sends alerts", desc: "Before you make poor emotional decisions" },
                { icon: Target, title: "Auto-corrects portfolio", desc: "Rebalances without your intervention" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4"
                >
                  <item.icon className="w-8 h-8 text-blue-400 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold">{item.title}</h4>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-full font-bold text-lg transition-all"
                style={{
                  background: "linear-gradient(90deg, #10B981 0%, #059669 100%)",
                  boxShadow: "0 0 30px rgba(16, 185, 129, 0.4)",
                }}
              >
                Activate AutoPilot
              </motion.button>
              <p className="text-center text-sm text-gray-400">Your portfolio is safer with A.I.R's automated protection</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ SECTION 11: FINAL CTA ============ */}
      <section
        className="py-32 px-4 sm:px-6 border-t text-center"
        style={{
          background: "linear-gradient(180deg, #1A093E 0%, #0E021A 100%)",
          borderColor: "rgba(255, 255, 255, 0.1)"
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-5xl sm:text-6xl font-bold mb-6">
            Invest Smarter. Stay Emotionless. Build Long-Term Wealth.
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Join investors protecting their portfolios with emotion-intelligent automation
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            {[
              { text: "Try AIR Agent", primary: true },
              { text: "Analyze Your Portfolio", primary: false },
              { text: "Join Waitlist", primary: false }
            ].map((btn, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setLocation("/planner")}
                className="px-8 py-3 rounded-full font-semibold text-lg transition-all"
                style={btn.primary ? {
                  background: "linear-gradient(90deg, #8B5CF6 0%, #3B82F6 100%)",
                  boxShadow: "0 0 30px rgba(139, 92, 246, 0.3)",
                } : {
                  background: "transparent",
                  border: "2px solid rgba(255, 255, 255, 0.2)",
                  color: "white"
                }}
              >
                {btn.text}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <div className="max-w-6xl mx-auto mt-16 sm:mt-24 pt-8 sm:pt-12 border-t px-4" style={{ borderColor: "rgba(255, 255, 255, 0.1)" }}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 mb-8 sm:mb-12 text-left text-xs sm:text-sm">
            {[
              { title: "Product", links: ["Features", "Security"] },
              { title: "Resources", links: ["Docs", "Blog", "Support"] },
              { title: "Company", links: ["About", "Careers", "Press"] },
              { title: "Legal", links: ["Privacy", "Terms", "Disclaimer"] },
              { title: "Connect", links: ["Twitter", "LinkedIn", "Discord"] }
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-bold text-white mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-gray-500 hover:text-white transition">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center text-xs text-gray-600 pt-8 border-t" style={{ borderColor: "rgba(255, 255, 255, 0.1)" }}>
            <p>© 2025 A.I.R. All rights reserved. | Disclaimer: Past performance ≠ Future results</p>
          </div>
        </div>
      </section>
    </div>
  );
}
