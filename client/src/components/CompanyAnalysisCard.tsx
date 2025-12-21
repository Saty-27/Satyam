import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";
import { TrendingUp, TrendingDown, DollarSign, CheckCircle2, Target, Zap, Brain, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface CompanyAnalysisProps {
  company: any;
}

export function CompanyAnalysisCard({ company }: CompanyAnalysisProps) {
  if (!company) return null;

  const chartData = company.trend?.map((value: number, index: number) => ({ 
    day: `Day ${index + 1}`, 
    price: value 
  })) || [];

  const detailedData = company.detailedAnalysis || {};
  const swot = company.swotAnalysis || {};
  const priceTargets = company.priceTargets || {};
  const keyMetrics = company.keyMetrics || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full space-y-4 mt-4"
    >
      {/* Investment Recommendation */}
      <motion.div 
        className="p-4 rounded-lg border-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20"
        style={{ borderColor: '#8B5CF6' }}
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Badge className="bg-emerald-500 text-white px-3 py-1">
              {company.investmentRating || 'BUY'}
            </Badge>
            <span className="text-2xl">{company.emoji}</span>
          </div>
          <div className="text-right">
            <p className="text-lg font-bold">{company.name}</p>
            <p className="text-xs text-gray-400">{company.industryRank}</p>
          </div>
        </div>
        
        <p className="text-sm text-gray-300 mb-3">{detailedData.whatIsHappening}</p>
        
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="text-gray-400">Current Price:</span> <strong className="text-green-400">₹{company.currentPrice?.toLocaleString()}</strong>
          </div>
          <div className={company.priceChange >= 0 ? "text-emerald-400" : "text-rose-400"}>
            {company.priceChange >= 0 ? <TrendingUp className="w-4 h-4 inline mr-1" /> : <TrendingDown className="w-4 h-4 inline mr-1" />}
            {company.priceChange >= 0 ? '+' : ''}{company.priceChange?.toFixed(2)} ({company.priceChangePercent}%)
          </div>
          <div><span className="text-gray-400">Hold Period:</span> <strong>{company.holdPeriod}</strong></div>
          <div><span className="text-gray-400">Target (1Y):</span> <strong className="text-blue-300">{priceTargets.baseCase || '₹4,100'}</strong></div>
        </div>
      </motion.div>

      {/* Price Chart */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="p-3 rounded-lg bg-white/5 border border-white/10"
      >
        <p className="text-sm font-semibold mb-2">📈 Price Trend (7 Days)</p>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis dataKey="day" stroke="#8884d8" style={{ fontSize: '12px' }} />
              <YAxis stroke="#8884d8" style={{ fontSize: '12px' }} />
              <Tooltip contentStyle={{ backgroundColor: '#1A093E', border: '1px solid #8B5CF6' }} />
              <Line type="monotone" dataKey="price" stroke="#8B5CF6" strokeWidth={2} dot={{ fill: '#3B82F6' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-4 gap-2"
      >
        {[
          { label: 'P/E Ratio', value: company.peRatio || '24.5', icon: '📊' },
          { label: 'ROE', value: (company.roe || '35.2') + '%', icon: '📈' },
          { label: 'EPS', value: '₹' + (company.eps || '156.8'), icon: '💰' },
          { label: 'Div Yield', value: (company.dividendYield || '1.5') + '%', icon: '🎁' }
        ].map((metric, i) => (
          <div key={i} className="p-2 rounded-lg bg-purple-500/20 border border-purple-400/30 text-center">
            <p className="text-xs text-gray-400">{metric.icon} {metric.label}</p>
            <p className="text-sm font-bold text-yellow-300">{metric.value}</p>
          </div>
        ))}
      </motion.div>

      {/* Why Buy */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-400/30"
      >
        <p className="text-sm font-semibold mb-2 flex items-center gap-1">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Why Buy?
        </p>
        <ul className="text-xs space-y-1 text-gray-300">
          {(detailedData.whyBuy || []).slice(0, 3).map((reason: string, i: number) => (
            <li key={i}>✓ {reason}</li>
          ))}
        </ul>
      </motion.div>

      {/* Buy, Hold, Exit */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-3 gap-2"
      >
        <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-400/30">
          <p className="text-xs font-semibold flex items-center gap-1 mb-2">
            <Zap className="w-3 h-3" /> Buy
          </p>
          <p className="text-xs text-gray-300">{detailedData.buyStrategy}</p>
        </div>
        <div className="p-3 rounded-lg bg-yellow-500/10 border border-yellow-400/30">
          <p className="text-xs font-semibold flex items-center gap-1 mb-2">
            <Target className="w-3 h-3" /> Hold
          </p>
          <p className="text-xs text-gray-300">{detailedData.holdStrategy}</p>
        </div>
        <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-400/30">
          <p className="text-xs font-semibold flex items-center gap-1 mb-2">
            <Brain className="w-3 h-3" /> Exit
          </p>
          <p className="text-xs text-gray-300">{detailedData.exitStrategy}</p>
        </div>
      </motion.div>

      {/* SWOT */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-2 gap-2"
      >
        {[
          { title: 'Strengths', data: swot.strengths, color: 'emerald' },
          { title: 'Weaknesses', data: swot.weaknesses, color: 'rose' },
          { title: 'Opportunities', data: swot.opportunities, color: 'blue' },
          { title: 'Threats', data: swot.threats, color: 'amber' }
        ].map((item) => (
          <div key={item.title} className={`p-3 rounded-lg bg-${item.color}-500/10 border border-${item.color}-400/30`}>
            <p className="text-xs font-bold mb-2">{item.title}</p>
            <ul className="text-xs space-y-1 text-gray-300">
              {(item.data || []).slice(0, 2).map((point: string, i: number) => (
                <li key={i}>• {point}</li>
              ))}
            </ul>
          </div>
        ))}
      </motion.div>

      {/* Price Targets */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="grid grid-cols-3 gap-2"
      >
        <div className="p-2 rounded-lg bg-green-500/20 border border-green-400 text-center">
          <p className="text-xs text-gray-400">🚀 Bull</p>
          <p className="text-sm font-bold text-green-300">{priceTargets.bullCase || '₹4,500'}</p>
        </div>
        <div className="p-2 rounded-lg bg-blue-500/20 border border-blue-400 text-center">
          <p className="text-xs text-gray-400">📊 Base</p>
          <p className="text-sm font-bold text-blue-300">{priceTargets.baseCase || '₹4,100'}</p>
        </div>
        <div className="p-2 rounded-lg bg-red-500/20 border border-red-400 text-center">
          <p className="text-xs text-gray-400">⚠️ Bear</p>
          <p className="text-sm font-bold text-red-300">{priceTargets.bearCase || '₹3,200'}</p>
        </div>
      </motion.div>

      {/* Beginner Tip */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-400/30"
      >
        <p className="text-xs font-semibold text-cyan-300 mb-1">💡 Beginner's Tip</p>
        <p className="text-xs text-gray-300">{detailedData.emotionalTip}</p>
      </motion.div>
    </motion.div>
  );
}
