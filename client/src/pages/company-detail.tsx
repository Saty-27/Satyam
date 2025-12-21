import React, { useMemo } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, TrendingUp, TrendingDown, BarChart3, PieChart, Shield, Zap, AlertCircle, Award, Briefcase, Target, Lightbulb, Users, FileText, Download } from "lucide-react";
import { motion } from "framer-motion";
import { MainNavBar } from "@/components/MainNavBar";
import { FloatingParticles } from "@/components/FloatingParticles";
import { getAllCompanies, getCompanyData } from "@/data/companiesData";

export default function CompanyDetail() {
  const [, setLocation] = useLocation();
  const pathname = typeof window !== "undefined" ? window.location.pathname : "";
  let companyQuery = pathname.split("/").pop() || "";
  
  // Decode URL-encoded characters
  companyQuery = decodeURIComponent(companyQuery);

  const company = useMemo(() => {
    const allCompanies = getAllCompanies();
    const searchTerm = companyQuery.toLowerCase().trim();
    
    // First try exact symbol match
    let found = allCompanies.find((c) => c.symbol.toLowerCase() === searchTerm);
    if (found) return found;
    
    // Then try by key
    found = allCompanies.find((c) => c.name.toLowerCase().replace(/\s+/g, '') === searchTerm.replace(/\s+/g, ''));
    if (found) return found;
    
    // Then try partial match with any word
    found = allCompanies.find((c) => {
      const companyWords = c.name.toLowerCase().split(/\s+/);
      const searchWords = searchTerm.split(/\s+/);
      return searchWords.some((word: string) => companyWords.some((cWord: string) => cWord.includes(word)));
    });
    if (found) return found;
    
    // Finally try substring match
    found = allCompanies.find((c) => c.name.toLowerCase().includes(searchTerm));
    return found || null;
  }, [companyQuery]);

  if (!company) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-20">
        <FloatingParticles />
        <MainNavBar />
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-cyan-300">Company Not Found</h1>
          <p className="text-gray-400">We couldn't find the company you're looking for.</p>
          <Button onClick={() => setLocation("/planner")} variant="outline" className="mt-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Planner
          </Button>
        </div>
      </div>
    );
  }

  const getRating = (pe?: number) => {
    if (!pe || pe === 0) return { label: "Data Unavailable", color: "text-gray-400", bgColor: "bg-gray-500/10", borderColor: "border-gray-400/30" };
    if (pe < 15) return { label: "Strong Buy", color: "text-emerald-400", bgColor: "bg-emerald-500/10", borderColor: "border-emerald-400/30" };
    if (pe < 25) return { label: "Buy", color: "text-cyan-400", bgColor: "bg-cyan-500/10", borderColor: "border-cyan-400/30" };
    if (pe < 40) return { label: "Hold", color: "text-yellow-400", bgColor: "bg-yellow-500/10", borderColor: "border-yellow-400/30" };
    return { label: "Sell", color: "text-rose-400", bgColor: "bg-rose-500/10", borderColor: "border-rose-400/30" };
  };

  const rating = getRating(company.fundamentals?.pe);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen relative" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <FloatingParticles />
      <MainNavBar />

      {/* Sticky Header */}
      <header className="sticky top-16 z-40 glass border-b border-cyan-400/20 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <Button
            variant="ghost"
            onClick={() => setLocation("/planner")}
            className="text-cyan-400 hover:text-cyan-300"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back
          </Button>
          <h1 className="text-xl sm:text-2xl font-bold text-cyan-300 flex-1">
            {company.symbol} Deep Dive Analysis
          </h1>
          <Button
            className="bg-cyan-500/20 border border-cyan-400/50 hover:bg-cyan-500/30 text-cyan-300"
            size="sm"
          >
            <Download className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">PDF Report</span>
          </Button>
        </div>
      </header>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
        
        {/* Hero Card - Company Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-cyan-500/20 rounded-3xl opacity-75 blur-2xl" />
          <div className="relative rounded-3xl p-8 sm:p-12 border border-cyan-400/30 bg-gradient-to-br from-cyan-500/5 via-purple-500/5 to-transparent backdrop-blur-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              {/* Left: Company Info */}
              <div className="md:col-span-2">
                <motion.div variants={itemVariants} className="mb-6">
                  <p className="text-cyan-400/80 text-sm font-semibold uppercase tracking-widest">Company Profile</p>
                  <h2 className="text-4xl sm:text-5xl font-bold text-white mb-2 mt-2">{company.symbol}</h2>
                  <p className="text-xl text-gray-400">{company.name}</p>
                </motion.div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <motion.div variants={itemVariants} className="bg-cyan-500/10 border border-cyan-400/30 rounded-xl p-4 hover:bg-cyan-500/20 transition-all">
                    <p className="text-xs text-gray-400 uppercase mb-1">Sector</p>
                    <p className="text-sm font-bold text-cyan-300">{company.sector}</p>
                  </motion.div>
                  <motion.div variants={itemVariants} className="bg-purple-500/10 border border-purple-400/30 rounded-xl p-4 hover:bg-purple-500/20 transition-all">
                    <p className="text-xs text-gray-400 uppercase mb-1">Market Cap</p>
                    <p className="text-sm font-bold text-purple-300">{company.marketCap}</p>
                  </motion.div>
                  <motion.div variants={itemVariants} className={`${rating.bgColor} border ${rating.borderColor} rounded-xl p-4 hover:opacity-80 transition-all`}>
                    <p className="text-xs text-gray-400 uppercase mb-1">Rating</p>
                    <p className={`text-sm font-bold ${rating.color}`}>{rating.label}</p>
                  </motion.div>
                </div>
              </div>

              {/* Right: Price Info */}
              <motion.div variants={itemVariants} className="flex flex-col justify-center items-center sm:items-end bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-400/20 rounded-2xl p-6">
                <p className="text-gray-400 text-sm mb-2">Current Price</p>
                <p className="text-5xl sm:text-6xl font-black text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text mb-4">
                  ₹{company.price.toFixed(0)}
                </p>
                <div className={`flex items-center justify-center gap-2 text-xl sm:text-2xl font-bold ${company.pctChange >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                  {company.pctChange >= 0 ? <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6" /> : <TrendingDown className="h-5 w-5 sm:h-6 sm:w-6" />}
                  {company.pctChange >= 0 ? "+" : ""}{company.pctChange.toFixed(2)}%
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Key Metrics Grid */}
        {company.fundamentals && (
          <motion.section
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="space-y-4"
          >
            <motion.h3 variants={itemVariants} className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
              <BarChart3 className="h-6 w-6" />
              Financial Fundamentals
            </motion.h3>
            <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {company.fundamentals.pe !== undefined && company.fundamentals.pe !== 0 && (
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group rounded-xl p-6 border border-purple-400/20 hover:border-purple-400/50 bg-purple-500/5 hover:bg-purple-500/10 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-2 bg-purple-500/20 rounded-lg">
                      <BarChart3 className="h-5 w-5 text-purple-400" />
                    </div>
                    <p className="text-gray-400 text-sm">P/E Ratio</p>
                  </div>
                  <p className="text-3xl font-bold text-purple-300 mb-2">{company.fundamentals.pe.toFixed(1)}x</p>
                  <p className="text-xs text-gray-500">
                    {company.fundamentals.pe < 15 ? "🟢 Undervalued" : company.fundamentals.pe < 25 ? "🟡 Fair Value" : "🔴 Premium"}
                  </p>
                </motion.div>
              )}

              {company.fundamentals.pb !== undefined && company.fundamentals.pb !== 0 && (
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group rounded-xl p-6 border border-cyan-400/20 hover:border-cyan-400/50 bg-cyan-500/5 hover:bg-cyan-500/10 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-2 bg-cyan-500/20 rounded-lg">
                      <PieChart className="h-5 w-5 text-cyan-400" />
                    </div>
                    <p className="text-gray-400 text-sm">P/B Ratio</p>
                  </div>
                  <p className="text-3xl font-bold text-cyan-300 mb-2">{company.fundamentals.pb.toFixed(1)}x</p>
                  <p className="text-xs text-gray-500">
                    {company.fundamentals.pb < 2 ? "🟢 Low" : company.fundamentals.pb < 4 ? "🟡 Moderate" : "🔴 High"}
                  </p>
                </motion.div>
              )}

              {company.fundamentals.roe !== undefined && company.fundamentals.roe !== 0 && (
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group rounded-xl p-6 border border-emerald-400/20 hover:border-emerald-400/50 bg-emerald-500/5 hover:bg-emerald-500/10 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-2 bg-emerald-500/20 rounded-lg">
                      <Award className="h-5 w-5 text-emerald-400" />
                    </div>
                    <p className="text-gray-400 text-sm">ROE</p>
                  </div>
                  <p className="text-3xl font-bold text-emerald-300 mb-2">{company.fundamentals.roe.toFixed(1)}%</p>
                  <p className="text-xs text-gray-500">
                    {company.fundamentals.roe > 20 ? "🟢 Excellent" : company.fundamentals.roe > 10 ? "🟡 Good" : "🔴 Weak"}
                  </p>
                </motion.div>
              )}

              {company.fundamentals.debt !== undefined && company.fundamentals.debt !== 0 && (
                <motion.div
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  className="group rounded-xl p-6 border border-rose-400/20 hover:border-rose-400/50 bg-rose-500/5 hover:bg-rose-500/10 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="p-2 bg-rose-500/20 rounded-lg">
                      <Shield className="h-5 w-5 text-rose-400" />
                    </div>
                    <p className="text-gray-400 text-sm">Debt/Equity</p>
                  </div>
                  <p className="text-3xl font-bold text-rose-300 mb-2">{company.fundamentals.debt.toFixed(1)}x</p>
                  <p className="text-xs text-gray-500">
                    {company.fundamentals.debt < 0.5 ? "🟢 Low" : company.fundamentals.debt < 1 ? "🟡 Moderate" : "🔴 High"}
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.section>
        )}

        {/* Business Overview */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {/* Investment Thesis */}
          <div className="rounded-2xl p-8 border border-cyan-400/20 bg-cyan-500/5 hover:bg-cyan-500/10 transition-all">
            <h3 className="text-xl font-bold text-cyan-300 flex items-center gap-2 mb-4">
              <Lightbulb className="h-5 w-5" />
              Investment Thesis
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              {company.sector.includes("Technology") 
                ? "Well-positioned in high-growth IT services with strong fundamentals and digital transformation tailwinds."
                : company.sector.includes("Pharma")
                ? "Robust pharmaceutical portfolio with strong IP and global market presence."
                : company.sector.includes("Finance")
                ? "Solid financials with diversified revenue streams and strong capital position."
                : "Established market leader with consistent growth and operational excellence."}
            </p>
            <div className="flex gap-2 flex-wrap">
              <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-400/30 rounded-full text-xs text-cyan-300">Strong Fundamentals</span>
              <span className="px-3 py-1 bg-purple-500/20 border border-purple-400/30 rounded-full text-xs text-purple-300">Growth Potential</span>
            </div>
          </div>

          {/* Risk Factors */}
          <div className="rounded-2xl p-8 border border-rose-400/20 bg-rose-500/5 hover:bg-rose-500/10 transition-all">
            <h3 className="text-xl font-bold text-rose-300 flex items-center gap-2 mb-4">
              <AlertCircle className="h-5 w-5" />
              Key Risk Factors
            </h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>• Market volatility and economic headwinds</li>
              <li>• Regulatory and compliance changes</li>
              <li>• Currency fluctuation exposure</li>
              <li>• Competitive market dynamics</li>
            </ul>
          </div>
        </motion.section>

        {/* Detailed Analysis Sections */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <h3 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <FileText className="h-6 w-6" />
            Comprehensive Analysis
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Competitive Advantages */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl p-8 border border-emerald-400/20 bg-emerald-500/5 backdrop-blur-sm"
            >
              <h4 className="text-lg font-bold text-emerald-300 mb-4 flex items-center gap-2">
                <Target className="h-5 w-5" />
                Competitive Advantages
              </h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>Market leadership and brand recognition</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>Strong financial position and cash flow</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>Diversified product/service portfolio</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-emerald-400">✓</span>
                  <span>Efficient operations and scale</span>
                </li>
              </ul>
            </motion.div>

            {/* Growth Drivers */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="rounded-2xl p-8 border border-purple-400/20 bg-purple-500/5 backdrop-blur-sm"
            >
              <h4 className="text-lg font-bold text-purple-300 mb-4 flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Growth Drivers
              </h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex gap-2">
                  <span className="text-purple-400">→</span>
                  <span>Digital transformation initiatives</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-purple-400">→</span>
                  <span>Emerging market expansion</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-purple-400">→</span>
                  <span>Product innovation and R&D</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-purple-400">→</span>
                  <span>Strategic partnerships and M&A</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.section>

        {/* Analyst Recommendation */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl p-8 border-2 border-cyan-400/50 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 backdrop-blur-md"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Investment Recommendation</h3>
              <p className="text-gray-300 flex items-center gap-2">
                <span className={`font-bold text-lg ${rating.color}`}>{rating.label}</span>
                <span className="text-gray-400 text-sm">|</span>
                <span className="text-gray-400">Based on fundamental analysis & valuation metrics</span>
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className={`px-8 py-4 rounded-xl font-bold text-white ${
                rating.color === "text-emerald-400" ? "bg-emerald-500/30 border border-emerald-400/50" :
                rating.color === "text-cyan-400" ? "bg-cyan-500/30 border border-cyan-400/50" :
                "bg-yellow-500/30 border border-yellow-400/50"
              }`}
            >
              Target Upside
            </motion.div>
          </div>
        </motion.section>

        {/* Disclaimer */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-2xl p-6 border border-yellow-400/30 bg-yellow-500/5"
        >
          <div className="flex gap-3">
            <AlertCircle className="h-5 w-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-yellow-300 font-semibold mb-1">Important Disclaimer</p>
              <p className="text-xs text-gray-400">
                This analysis is for informational purposes only and should not be considered as financial advice. Always conduct your own research, consider your risk tolerance, and consult with a qualified financial advisor before making any investment decisions. Past performance does not guarantee future results. Market conditions and company fundamentals may change rapidly.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
        >
          <Button
            onClick={() => setLocation("/planner")}
            className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold py-3 rounded-lg text-base"
          >
            <Briefcase className="mr-2 h-5 w-5" />
            Search More Companies
          </Button>
          <Button
            onClick={() => setLocation("/market")}
            className="border-2 border-cyan-400/50 text-cyan-300 hover:bg-cyan-500/10 font-semibold py-3 rounded-lg text-base"
            variant="outline"
          >
            <BarChart3 className="mr-2 h-5 w-5" />
            View Market Intelligence
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
