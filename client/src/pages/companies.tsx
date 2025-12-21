import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, TrendingUp, TrendingDown, X } from "lucide-react";
import { useLocation } from "wouter";

interface CompanyProfile {
  id: string;
  name: string;
  ticker: string;
  sector: string;
  industry: string;
  currentPrice: number;
  priceChange: number;
  priceChangePercent: number;
  emoji: string;
  sentiment: string;
  summary: string;
  highlights?: string[];
  keyMetrics?: {
    peRatio?: number;
    pbRatio?: number;
    roe?: number;
    roce?: number;
    debtToEquity?: number;
    dividendYield?: number;
  };
  businessSegments?: Array<{ name: string; contribution: string }>;
  strengths?: string[];
  weaknesses?: string[];
  opportunities?: string[];
  threats?: string[];
  valuation?: {
    consensus: string;
    baseTarget: string;
    bullTarget: string;
    bearTarget: string;
  };
  investmentRating: string;
  riskLevel: "low" | "medium" | "high";
}

export default function CompaniesPage() {
  const [, setLocation] = useLocation();
  const [companies, setCompanies] = useState<CompanyProfile[]>([]);
  const [filteredCompanies, setFilteredCompanies] = useState<CompanyProfile[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedCompany, setSelectedCompany] = useState<CompanyProfile | null>(null);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const response = await fetch("/api/companies");
        if (response.ok) {
          const data = await response.json();
          setCompanies(data);
          setFilteredCompanies(data);
        }
      } catch (error) {
        console.error("Failed to fetch companies:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCompanies();
  }, []);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.trim() === "") {
      setFilteredCompanies(companies);
      setSelectedCompany(null);
    } else {
      try {
        const response = await fetch(`/api/companies-search?q=${encodeURIComponent(query)}`);
        if (response.ok) {
          const results = await response.json();
          setFilteredCompanies(results);
          // Auto-open detail view if exactly one match
          if (results.length === 1) {
            setSelectedCompany(results[0]);
          } else {
            setSelectedCompany(null);
          }
        } else {
          setFilteredCompanies([]);
          setSelectedCompany(null);
        }
      } catch (error) {
        console.error("Search failed:", error);
        const filtered = companies.filter(
          (company) =>
            company.name.toLowerCase().includes(query.toLowerCase()) ||
            company.ticker.toLowerCase().includes(query.toLowerCase()) ||
            company.sector.toLowerCase().includes(query.toLowerCase()) ||
            company.industry.toLowerCase().includes(query.toLowerCase())
        );
        setFilteredCompanies(filtered);
        // Auto-open detail view if exactly one match
        if (filtered.length === 1) {
          setSelectedCompany(filtered[0]);
        } else {
          setSelectedCompany(null);
        }
      }
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "text-green-400";
      case "medium":
        return "text-yellow-400";
      case "high":
        return "text-red-400";
      default:
        return "text-white";
    }
  };

  const getRatingColor = (rating: string) => {
    if (rating.includes("BUY")) return "text-green-400";
    if (rating.includes("SELL")) return "text-red-400";
    return "text-yellow-400";
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-black">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Company <span className="text-gradient">Profiles</span>
          </h1>
          <p className="text-gray-400">
            Deep-dive analysis of {companies.length} companies across sectors
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative">
            <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search companies by name, ticker, or sector..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800/50 border border-purple-500/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/60 focus:ring-2 focus:ring-purple-500/20"
            />
          </div>
        </motion.div>

        {/* Companies Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-gray-400">Loading companies...</div>
          </div>
        ) : filteredCompanies.length === 0 ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-gray-400">No companies found</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCompanies.map((company, index) => (
              <motion.div
                key={company.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSelectedCompany(company)}
                className="glass-card rounded-xl p-6 border border-white/10 hover:border-purple-500/50 cursor-pointer transition-all hover:shadow-lg hover:shadow-purple-500/20"
              >
                {/* Company Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-3xl">{company.emoji}</span>
                      <div>
                        <p className="font-bold text-white text-sm">
                          {company.ticker}
                        </p>
                        <p className="text-xs text-gray-400">{company.sector}</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-300 line-clamp-2">
                      {company.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">₹{company.currentPrice.toLocaleString()}</p>
                    <div className={`flex items-center gap-1 justify-end ${
                      company.priceChangePercent >= 0
                        ? "text-green-400"
                        : "text-red-400"
                    }`}>
                      {company.priceChangePercent >= 0 ? (
                        <TrendingUp className="w-4 h-4" />
                      ) : (
                        <TrendingDown className="w-4 h-4" />
                      )}
                      <span className="text-xs font-semibold">
                        {Math.abs(company.priceChangePercent).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex gap-2 mb-4">
                  <span className={`text-xs px-2 py-1 rounded-full bg-opacity-20 ${getRatingColor(
                    company.investmentRating
                  )}`}>
                    {company.investmentRating.split(" ")[0]}
                  </span>
                  <span className={`text-xs px-2 py-1 rounded-full bg-opacity-20 ${getRiskColor(
                    company.riskLevel
                  )}`}>
                    {company.riskLevel.charAt(0).toUpperCase() + company.riskLevel.slice(1)} Risk
                  </span>
                </div>

                {/* Summary */}
                <p className="text-xs text-gray-400 line-clamp-2">
                  {company.summary}
                </p>

                {/* Industry */}
                <p className="text-xs text-purple-400 mt-3 pt-3 border-t border-white/10">
                  {company.industry}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Company Detail Modal - FULL DATA */}
      {selectedCompany && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedCompany(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card rounded-2xl border border-white/10 max-w-4xl w-full my-auto p-8 max-h-[95vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl">{selectedCompany.emoji}</span>
                  <div>
                    <h2 className="text-3xl font-bold text-white">
                      {selectedCompany.ticker}
                    </h2>
                    <p className="text-lg text-purple-400">{selectedCompany.name}</p>
                    <p className="text-sm text-gray-400">{selectedCompany.sector}</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSelectedCompany(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={32} />
              </button>
            </div>

            {/* Price Section */}
            <div className="grid grid-cols-4 gap-4 mb-6 pb-6 border-b border-white/10">
              <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-lg p-4 border border-purple-500/20">
                <p className="text-xs text-gray-400 mb-1">Current Price</p>
                <p className="text-2xl font-bold text-white">
                  ₹{selectedCompany.currentPrice.toLocaleString()}
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-lg p-4 border border-purple-500/20">
                <p className="text-xs text-gray-400 mb-1">Change (₹)</p>
                <p className={`text-2xl font-bold ${
                  selectedCompany.priceChange >= 0 ? "text-green-400" : "text-red-400"
                }`}>
                  {selectedCompany.priceChange >= 0 ? "+" : ""}{selectedCompany.priceChange.toFixed(1)}
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-lg p-4 border border-purple-500/20">
                <p className="text-xs text-gray-400 mb-1">Change (%)</p>
                <p className={`text-2xl font-bold ${
                  selectedCompany.priceChangePercent >= 0 ? "text-green-400" : "text-red-400"
                }`}>
                  {selectedCompany.priceChangePercent >= 0 ? "+" : ""}{selectedCompany.priceChangePercent.toFixed(2)}%
                </p>
              </div>
              <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 rounded-lg p-4 border border-purple-500/20">
                <p className="text-xs text-gray-400 mb-1">Sentiment</p>
                <p className={`text-xl font-bold ${
                  selectedCompany.sentiment === "Bullish" ? "text-green-400" :
                  selectedCompany.sentiment === "Bearish" ? "text-red-400" : "text-yellow-400"
                }`}>
                  {selectedCompany.sentiment}
                </p>
              </div>
            </div>

            {/* Summary & Ratings */}
            <div className="mb-6 pb-6 border-b border-white/10">
              <h3 className="text-lg font-bold text-white mb-3">Company Overview</h3>
              <p className="text-sm text-gray-300 mb-4">{selectedCompany.summary}</p>
              
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="px-4 py-3 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-lg border border-purple-500/30">
                  <p className="text-xs text-gray-400 mb-1">Investment Rating</p>
                  <p className={`text-lg font-bold ${getRatingColor(selectedCompany.investmentRating)}`}>
                    {selectedCompany.investmentRating}
                  </p>
                </div>
                <div className="px-4 py-3 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-lg border border-purple-500/30">
                  <p className="text-xs text-gray-400 mb-1">Risk Level</p>
                  <p className={`text-lg font-bold ${getRiskColor(selectedCompany.riskLevel)}`}>
                    {selectedCompany.riskLevel.charAt(0).toUpperCase() + selectedCompany.riskLevel.slice(1)}
                  </p>
                </div>
                <div className="px-4 py-3 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-lg border border-purple-500/30">
                  <p className="text-xs text-gray-400 mb-1">Industry</p>
                  <p className="text-sm font-semibold text-cyan-400 line-clamp-2">{selectedCompany.industry}</p>
                </div>
              </div>

              {selectedCompany.highlights && selectedCompany.highlights.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-purple-400 mb-2">Key Highlights</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedCompany.highlights.slice(0, 5).map((highlight, idx) => (
                      <span key={idx} className="text-xs px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-300">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Key Metrics */}
            {selectedCompany.keyMetrics && (
              <div className="mb-6 pb-6 border-b border-white/10">
                <h3 className="text-lg font-bold text-white mb-4">📊 Key Financial Metrics</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {selectedCompany.keyMetrics.peRatio && (
                    <div className="bg-slate-800/50 rounded-lg p-4 border border-white/10">
                      <p className="text-xs text-gray-400">PE Ratio</p>
                      <p className="text-2xl font-bold text-cyan-400">{selectedCompany.keyMetrics.peRatio.toFixed(2)}</p>
                    </div>
                  )}
                  {selectedCompany.keyMetrics.pbRatio && (
                    <div className="bg-slate-800/50 rounded-lg p-4 border border-white/10">
                      <p className="text-xs text-gray-400">PB Ratio</p>
                      <p className="text-2xl font-bold text-cyan-400">{selectedCompany.keyMetrics.pbRatio.toFixed(2)}</p>
                    </div>
                  )}
                  {selectedCompany.keyMetrics.roe && (
                    <div className="bg-slate-800/50 rounded-lg p-4 border border-white/10">
                      <p className="text-xs text-gray-400">ROE</p>
                      <p className="text-2xl font-bold text-green-400">{selectedCompany.keyMetrics.roe.toFixed(2)}%</p>
                    </div>
                  )}
                  {selectedCompany.keyMetrics.roce && (
                    <div className="bg-slate-800/50 rounded-lg p-4 border border-white/10">
                      <p className="text-xs text-gray-400">ROCE</p>
                      <p className="text-2xl font-bold text-green-400">{selectedCompany.keyMetrics.roce.toFixed(2)}%</p>
                    </div>
                  )}
                  {selectedCompany.keyMetrics.debtToEquity && (
                    <div className="bg-slate-800/50 rounded-lg p-4 border border-white/10">
                      <p className="text-xs text-gray-400">Debt/Equity</p>
                      <p className="text-2xl font-bold text-yellow-400">{selectedCompany.keyMetrics.debtToEquity.toFixed(2)}</p>
                    </div>
                  )}
                  {selectedCompany.keyMetrics.dividendYield && (
                    <div className="bg-slate-800/50 rounded-lg p-4 border border-white/10">
                      <p className="text-xs text-gray-400">Dividend Yield</p>
                      <p className="text-2xl font-bold text-purple-400">{selectedCompany.keyMetrics.dividendYield.toFixed(2)}%</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Business Segments */}
            {selectedCompany.businessSegments && selectedCompany.businessSegments.length > 0 && (
              <div className="mb-6 pb-6 border-b border-white/10">
                <h3 className="text-lg font-bold text-white mb-4">🏢 Business Segments</h3>
                <div className="space-y-2">
                  {selectedCompany.businessSegments.map((segment, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg border border-white/10">
                      <span className="text-sm text-gray-300">{segment.name}</span>
                      <span className="text-sm font-semibold text-purple-400">{segment.contribution}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SWOT Analysis */}
            <div className="mb-6 pb-6 border-b border-white/10">
              <h3 className="text-lg font-bold text-white mb-4">🎯 SWOT Analysis</h3>
              <div className="grid grid-cols-2 gap-4">
                {selectedCompany.strengths && selectedCompany.strengths.length > 0 && (
                  <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/30">
                    <p className="text-sm font-bold text-green-400 mb-3">💪 Strengths</p>
                    <ul className="space-y-2">
                      {selectedCompany.strengths.map((item, idx) => (
                        <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                          <span className="text-green-400 mt-0.5">✓</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedCompany.weaknesses && selectedCompany.weaknesses.length > 0 && (
                  <div className="bg-red-500/10 rounded-lg p-4 border border-red-500/30">
                    <p className="text-sm font-bold text-red-400 mb-3">⚠️ Weaknesses</p>
                    <ul className="space-y-2">
                      {selectedCompany.weaknesses.map((item, idx) => (
                        <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                          <span className="text-red-400 mt-0.5">✗</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedCompany.opportunities && selectedCompany.opportunities.length > 0 && (
                  <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/30">
                    <p className="text-sm font-bold text-blue-400 mb-3">🎁 Opportunities</p>
                    <ul className="space-y-2">
                      {selectedCompany.opportunities.map((item, idx) => (
                        <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                          <span className="text-blue-400 mt-0.5">→</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {selectedCompany.threats && selectedCompany.threats.length > 0 && (
                  <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/30">
                    <p className="text-sm font-bold text-yellow-400 mb-3">🔴 Threats</p>
                    <ul className="space-y-2">
                      {selectedCompany.threats.map((item, idx) => (
                        <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                          <span className="text-yellow-400 mt-0.5">!</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Valuation Targets */}
            {selectedCompany.valuation && (
              <div className="mb-6 pb-6 border-b border-white/10">
                <h3 className="text-lg font-bold text-white mb-4">🎯 Valuation & Price Targets</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 rounded-lg p-4 border border-purple-500/30">
                    <p className="text-xs text-gray-400 mb-1">Consensus</p>
                    <p className="text-lg font-bold text-purple-400">{selectedCompany.valuation.consensus}</p>
                  </div>
                  <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 rounded-lg p-4 border border-cyan-500/30">
                    <p className="text-xs text-gray-400 mb-1">Base Target</p>
                    <p className="text-lg font-bold text-cyan-400">{selectedCompany.valuation.baseTarget}</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 rounded-lg p-4 border border-green-500/30">
                    <p className="text-xs text-gray-400 mb-1">Bull Target</p>
                    <p className="text-lg font-bold text-green-400">{selectedCompany.valuation.bullTarget}</p>
                  </div>
                  <div className="bg-gradient-to-br from-red-500/10 to-red-500/5 rounded-lg p-4 border border-red-500/30">
                    <p className="text-xs text-gray-400 mb-1">Bear Target</p>
                    <p className="text-lg font-bold text-red-400">{selectedCompany.valuation.bearTarget}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Close Button */}
            <button
              onClick={() => setSelectedCompany(null)}
              className="w-full py-3 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-semibold rounded-lg transition-all"
            >
              Close Details
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
