import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, BarChart3, PieChart, Target } from "lucide-react";
import { useLocation } from "wouter";

interface CompanyData {
  name: string;
  symbol: string;
  sector: string;
  price: number;
  pctChange: number;
  marketCap: string;
  fundamentals?: {
    pe?: number;
    pb?: number;
    roe?: number;
    debt?: number;
  };
  analystRating?: string;
  targetPrice?: string;
  highlights?: string[];
}

export function CompanyCard({ company }: { company: CompanyData }) {
  const [, setLocation] = useLocation();

  const handleViewDetails = () => {
    setLocation(`/company/${company.symbol.toLowerCase()}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      onClick={handleViewDetails}
      className="cursor-pointer group"
    >
      <div className="bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-cyan-500/5 border border-cyan-400/30 rounded-xl p-5 hover:border-cyan-400/60 hover:shadow-lg hover:shadow-cyan-400/20 transition-all duration-300 backdrop-blur-xl">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-cyan-300">{company.symbol}</h3>
            <p className="text-xs text-gray-400 truncate">{company.name}</p>
            <p className="text-xs text-purple-400 mt-1">{company.sector}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-white">₹{company.price.toFixed(0)}</p>
            <div
              className={`flex items-center justify-end gap-1 mt-1 ${
                company.pctChange >= 0 ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {company.pctChange >= 0 ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span className="font-semibold">
                {company.pctChange >= 0 ? "+" : ""}
                {company.pctChange.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>

        {/* Market Cap */}
        <div className="bg-white/5 rounded-lg p-3 mb-4 border border-white/10">
          <p className="text-xs text-gray-400 flex items-center gap-2">
            <BarChart3 className="h-3.5 w-3.5 text-cyan-400" />
            Market Cap: <span className="text-cyan-300 font-semibold">{company.marketCap}</span>
          </p>
        </div>

        {/* Fundamentals Grid */}
        {company.fundamentals && (
          <div className="grid grid-cols-4 gap-2 mb-4">
            {company.fundamentals.pe !== undefined && company.fundamentals.pe !== 0 && (
              <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                <p className="text-xs text-gray-400">P/E</p>
                <p className="text-sm font-bold text-purple-300">{company.fundamentals.pe.toFixed(1)}x</p>
              </div>
            )}
            {company.fundamentals.pb !== undefined && company.fundamentals.pb !== 0 && (
              <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                <p className="text-xs text-gray-400">P/B</p>
                <p className="text-sm font-bold text-cyan-300">{company.fundamentals.pb.toFixed(1)}x</p>
              </div>
            )}
            {company.fundamentals.roe !== undefined && company.fundamentals.roe !== 0 && (
              <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                <p className="text-xs text-gray-400">ROE</p>
                <p className="text-sm font-bold text-emerald-300">{company.fundamentals.roe.toFixed(1)}%</p>
              </div>
            )}
            {company.fundamentals.debt !== undefined && company.fundamentals.debt !== 0 && (
              <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                <p className="text-xs text-gray-400">Debt</p>
                <p className="text-sm font-bold text-rose-300">{company.fundamentals.debt.toFixed(1)}x</p>
              </div>
            )}
          </div>
        )}

        {/* Analyst Rating & Target Price */}
        {(company.analystRating || company.targetPrice) && (
          <div className="grid grid-cols-2 gap-2 mb-4">
            {company.analystRating && (
              <div className="bg-emerald-500/10 rounded-lg p-2 border border-emerald-400/30">
                <p className="text-xs text-gray-400">Rating</p>
                <p className="text-sm font-bold text-emerald-300">{company.analystRating}</p>
              </div>
            )}
            {company.targetPrice && (
              <div className="bg-cyan-500/10 rounded-lg p-2 border border-cyan-400/30">
                <p className="text-xs text-gray-400">Target</p>
                <p className="text-sm font-bold text-cyan-300">{company.targetPrice}</p>
              </div>
            )}
          </div>
        )}

        {/* Highlights */}
        {company.highlights && company.highlights.length > 0 && (
          <div className="bg-white/5 rounded-lg p-3 mb-4 border border-white/10 max-h-24 overflow-y-auto">
            <p className="text-xs text-gray-400 mb-2 font-semibold">Key Highlights:</p>
            <ul className="space-y-1">
              {company.highlights.slice(0, 3).map((highlight, idx) => (
                <li key={idx} className="text-xs text-gray-300 flex items-start gap-2">
                  <span className="text-cyan-400 flex-shrink-0">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* View Details Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 hover:from-cyan-500/40 hover:to-purple-500/40 border border-cyan-400/30 hover:border-cyan-400/60 text-cyan-300 font-semibold py-2.5 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group"
        >
          <Target className="h-4 w-4" />
          View Full Analysis
          <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
        </motion.button>
      </div>
    </motion.div>
  );
}
