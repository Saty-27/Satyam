import { useQuery } from "@tanstack/react-query";
import { useRoute, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, TrendingDown, DollarSign, BarChart3, Target, AlertCircle, CheckCircle2, Brain, Shield, Zap } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FloatingParticles } from "@/components/FloatingParticles";
import type { CompanySentiment } from "@shared/schema";
import { useState } from "react";

export default function Company() {
  const [, params] = useRoute("/company/:name");
  const [, setLocation] = useLocation();
  const companyName = params?.name;

  const { data, isLoading } = useQuery<CompanySentiment>({
    queryKey: ["/api/company", companyName],
    queryFn: async () => {
      const response = await fetch(`/api/company/${companyName}`);
      if (!response.ok) throw new Error("Company not found");
      return response.json();
    },
    enabled: !!companyName,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0E021A] via-[#1A093E] to-[#120829]">
        <FloatingParticles />
        <div className="relative z-10 max-w-7xl mx-auto px-4 py-12">
          <div className="h-96 bg-white/5 rounded-xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0E021A] via-[#1A093E] to-[#120829] flex items-center justify-center">
        <FloatingParticles />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white mb-2">Company Not Found</h2>
          <p className="text-gray-400 mb-6">Try searching for a valid company</p>
          <Button onClick={() => setLocation("/")} className="bg-purple-600 hover:bg-purple-700">
            Back to Home
          </Button>
        </motion.div>
      </div>
    );
  }

  const chartData = data.trend.map((value, index) => ({ day: `Day ${index + 1}`, price: value }));
  const detailedData = (data as any).detailedAnalysis || {};
  const keyMetrics = (data as any).keyMetrics || {};
  const swot = (data as any).swotAnalysis || {};
  const priceTargets = (data as any).priceTargets || {};

  const MetricCard = ({ label, value, unit = "", icon: Icon, highlight = false }: any) => (
    <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} className={`p-4 rounded-lg border ${highlight ? 'bg-purple-500/20 border-purple-400' : 'bg-white/5 border-white/10'}`}>
      <div className="flex items-center gap-2 mb-2">
        <Icon className="w-4 h-4 text-blue-400" />
        <p className="text-sm text-gray-400">{label}</p>
      </div>
      <p className={`text-2xl font-bold ${highlight ? 'text-yellow-300' : 'text-white'}`}>{value}{unit}</p>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0E021A] via-[#1A093E] to-[#120829] text-white" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <FloatingParticles />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" onClick={() => setLocation("/")} className="text-gray-400 hover:text-white">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back
          </Button>
        </div>

        {/* Investment Recommendation Banner */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 p-8 rounded-2xl border-2" style={{ borderColor: '#8B5CF6', backgroundColor: 'rgba(139, 92, 246, 0.1)' }}>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Badge className="bg-emerald-500/80 text-white text-lg px-4 py-2">{(data as any).investmentRating || 'BUY'}</Badge>
                <span className="text-3xl">{(data as any).emoji}</span>
              </div>
              <h1 className="text-4xl font-bold mb-4">{data.name}</h1>
              <p className="text-xl text-gray-300 mb-6">{detailedData.whatIsHappening}</p>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-400" />
                  <span>Current Price: <strong>₹{data.currentPrice.toLocaleString()}</strong></span>
                </div>
                <div className={`flex items-center gap-2 ${data.priceChange >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {data.priceChange >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                  <span>{data.priceChange >= 0 ? '+' : ''}{data.priceChange.toFixed(2)} ({data.priceChangePercent}%)</span>
                </div>
              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-500/20 rounded-lg border border-blue-400">
                <p className="text-xs text-gray-400 mb-2">Hold Period</p>
                <p className="text-xl font-bold">{(data as any).holdPeriod}</p>
              </div>
              <div className="p-4 bg-yellow-500/20 rounded-lg border border-yellow-400">
                <p className="text-xs text-gray-400 mb-2">Risk Level</p>
                <p className="text-lg font-bold">{(data as any).riskLevel}</p>
              </div>
              <div className="p-4 bg-purple-500/20 rounded-lg border border-purple-400 col-span-2">
                <p className="text-xs text-gray-400 mb-2">1-Year Target</p>
                <p className="text-2xl font-bold">{priceTargets.baseCase || '₹4,100'}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Price Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-8 p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="text-2xl font-bold mb-6">Price Trend (7 Days)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <XAxis dataKey="day" stroke="#8884d8" />
              <YAxis stroke="#8884d8" />
              <Tooltip contentStyle={{ backgroundColor: '#1A093E', border: '1px solid #8B5CF6' }} />
              <Line type="monotone" dataKey="price" stroke="#8B5CF6" strokeWidth={2} dot={{ fill: '#3B82F6' }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Key Metrics Grid */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Key Financial Metrics</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <MetricCard label="P/E Ratio" value={(data as any).peRatio || '24.5'} highlight icon={BarChart3} />
            <MetricCard label="ROE" value={(data as any).roe || '35.2'} unit="%" icon={TrendingUp} />
            <MetricCard label="EPS" value={(data as any).eps || '156.8'} icon={DollarSign} />
            <MetricCard label="Dividend Yield" value={(data as any).dividendYield || '1.5'} unit="%" icon={Target} />
          </div>
        </motion.div>

        {/* Why Buy Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-8 p-6 rounded-2xl bg-emerald-500/10 border border-emerald-400/30">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <CheckCircle2 className="w-6 h-6 text-emerald-400" /> Why Buy?
          </h2>
          <ul className="grid md:grid-cols-2 gap-4">
            {detailedData.whyBuy?.map((reason: string, i: number) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-emerald-400 font-bold">✓</span>
                <span className="text-gray-300">{reason}</span>
              </li>
            )) || <li>Loading...</li>}
          </ul>
        </motion.div>

        {/* Buy, Hold, Exit Strategies */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-8 grid md:grid-cols-3 gap-4">
          <div className="p-6 rounded-xl bg-blue-500/10 border border-blue-400/30">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5" /> Buy Strategy
            </h3>
            <p className="text-gray-300">{detailedData.buyStrategy}</p>
          </div>
          <div className="p-6 rounded-xl bg-yellow-500/10 border border-yellow-400/30">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <Target className="w-5 h-5" /> Hold Strategy
            </h3>
            <p className="text-gray-300">{detailedData.holdStrategy}</p>
          </div>
          <div className="p-6 rounded-xl bg-purple-500/10 border border-purple-400/30">
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2">
              <Brain className="w-5 h-5" /> Exit Strategy
            </h3>
            <p className="text-gray-300">{detailedData.exitStrategy}</p>
          </div>
        </motion.div>

        {/* SWOT Analysis */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-8">
          <h2 className="text-2xl font-bold mb-6">SWOT Analysis</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { title: 'Strengths', data: swot.strengths, color: 'emerald' },
              { title: 'Weaknesses', data: swot.weaknesses, color: 'rose' },
              { title: 'Opportunities', data: swot.opportunities, color: 'blue' },
              { title: 'Threats', data: swot.threats, color: 'amber' }
            ].map((item) => (
              <div key={item.title} className={`p-4 rounded-lg bg-${item.color}-500/10 border border-${item.color}-400/30`}>
                <h3 className="font-bold mb-3">{item.title}</h3>
                <ul className="space-y-2">
                  {(item.data || []).slice(0, 3).map((point: string, i: number) => (
                    <li key={i} className="text-sm text-gray-300">• {point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Latest News */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Latest News</h2>
          <div className="space-y-3">
            {data.news?.map((news: any, i: number) => (
              <div key={i} className="p-4 rounded-lg bg-white/5 border border-white/10 hover:border-purple-400 transition">
                <h3 className="font-semibold text-blue-300 mb-1">{news.title}</h3>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{news.source}</span>
                  <span>{news.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Beginner Guide Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-12 p-8 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/30">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Brain className="w-6 h-6 text-cyan-400" /> Beginner's Guide
          </h2>
          <div className="space-y-4 text-gray-300">
            <div>
              <p className="font-semibold text-cyan-300 mb-2">📊 What is P/E Ratio?</p>
              <p>Price-to-Earnings ratio shows how many rupees investors pay for every rupee of profit. Lower is cheaper, higher means market expects more growth.</p>
            </div>
            <div>
              <p className="font-semibold text-cyan-300 mb-2">📈 What is ROE?</p>
              <p>Return on Equity shows how efficiently company generates profit from shareholder money. Above 15% is considered strong.</p>
            </div>
            <div>
              <p className="font-semibold text-cyan-300 mb-2">💰 Emotional Tip</p>
              <p className="text-yellow-300">{detailedData.emotionalTip}</p>
            </div>
          </div>
        </motion.div>

        {/* Price Targets */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="mb-12 p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="text-2xl font-bold mb-6">Price Targets</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-green-500/20 rounded-lg border border-green-400">
              <p className="text-sm text-gray-400 mb-2">Bull Case 🚀</p>
              <p className="text-2xl font-bold text-green-300">{priceTargets.bullCase}</p>
            </div>
            <div className="p-4 bg-blue-500/20 rounded-lg border border-blue-400">
              <p className="text-sm text-gray-400 mb-2">Base Case 📊</p>
              <p className="text-2xl font-bold text-blue-300">{priceTargets.baseCase}</p>
            </div>
            <div className="p-4 bg-red-500/20 rounded-lg border border-red-400">
              <p className="text-sm text-gray-400 mb-2">Bear Case ⚠️</p>
              <p className="text-2xl font-bold text-red-300">{priceTargets.bearCase}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
