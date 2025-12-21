import { motion } from "framer-motion";
import { Brain, TrendingUp, AlertCircle } from "lucide-react";
import type { EmotionalDNA } from "@/lib/emotionalDNA";
import { getRiskLevelColor, getRiskLevelText } from "@/lib/emotionalDNA";

interface DNAInsightProps {
  dna: EmotionalDNA;
}

export function DNAInsight({ dna }: DNAInsightProps) {
  const riskColor = getRiskLevelColor(dna.riskLevel);
  const riskText = getRiskLevelText(dna.riskLevel);

  const emotionMeanings = {
    low: "You make balanced, rational decisions with minimal emotional influence. Your portfolio likely benefits from consistent, long-term strategy.",
    medium: "You experience normal emotions but maintain control. This is healthy - complete apathy to markets is unrealistic. Stay vigilant during market swings.",
    high: "Your emotional reactions significantly impact decisions. Consider using auto-correction and waiting 24 hours before major trades."
  };

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-purple-900/30 to-indigo-900/30 p-6 backdrop-blur-sm"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-indigo-500/10" />
        
        <div className="relative">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-indigo-600">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Your Profile</h3>
              <p className="text-xs text-white/50 mt-1">What your data tells us about you</p>
            </div>
          </div>
          
          <p className="text-white/90 leading-relaxed text-sm">
            {dna.prediction}
          </p>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/50 p-6 backdrop-blur-sm"
      >
        <div className="relative">
          <div className="mb-4 flex items-center gap-3">
            <div 
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={{ 
                background: `linear-gradient(135deg, ${riskColor}, ${riskColor}dd)`,
                boxShadow: `0 4px 12px ${riskColor}40`
              }}
            >
              <AlertCircle className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Risk Level</h3>
              <p className="text-xs text-white/50 mt-1">How emotional you get under market stress</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm text-white/60">Your Current Status:</p>
              <p className="text-xl font-bold" style={{ color: riskColor }}>
                {riskText.toUpperCase()}
              </p>
            </div>
            
            <div className="bg-white/5 rounded-lg p-3 border border-white/10">
              <p className="text-xs text-white/70 leading-relaxed">
                {emotionMeanings[dna.riskLevel as keyof typeof emotionMeanings]}
              </p>
            </div>
            
            <div className="flex items-center gap-2 text-xs text-white/50">
              <span>📊 {dna.biasHistory.length} emotional events tracked</span>
            </div>
          </div>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-cyan-900/30 to-blue-900/30 p-6 backdrop-blur-sm"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10" />
        
        <div className="relative">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Tips for You</h3>
              <p className="text-xs text-white/50 mt-1">Practical actions to improve</p>
            </div>
          </div>
          
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
              <span className="mt-0.5 text-cyan-400 font-bold text-lg flex-shrink-0">→</span>
              <span className="text-white/80"><span className="font-semibold text-white">Track</span> your emotions: Keep notes when buying/selling. Patterns emerge!</span>
            </li>
            <li className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
              <span className="mt-0.5 text-cyan-400 font-bold text-lg flex-shrink-0">→</span>
              <span className="text-white/80"><span className="font-semibold text-white">Wait 24 hours</span> before major trades. Sleep helps clear emotion.</span>
            </li>
            <li className="flex items-start gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
              <span className="mt-0.5 text-cyan-400 font-bold text-lg flex-shrink-0">→</span>
              <span className="text-white/80"><span className="font-semibold text-white">Use stop-losses</span> to prevent panic selling in downturns.</span>
            </li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
