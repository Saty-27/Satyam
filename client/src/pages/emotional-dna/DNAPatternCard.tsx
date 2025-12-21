import { motion } from "framer-motion";
import type { EmotionalPattern } from "@/lib/emotionalDNA";
import { getEmotionColor, getEmotionIcon, getEmotionGradient } from "@/lib/emotionalDNA";
import { Progress } from "@/components/ui/progress";

interface DNAPatternCardProps {
  pattern: EmotionalPattern;
  index: number;
}

export function DNAPatternCard({ pattern, index }: DNAPatternCardProps) {
  const Icon = getEmotionIcon(pattern.type);
  const color = getEmotionColor(pattern.type);
  const gradient = getEmotionGradient(pattern.type);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/50 p-6 backdrop-blur-sm transition-all hover:border-white/20 hover:shadow-xl"
      style={{
        boxShadow: `0 0 20px ${color}20`
      }}
    >
      <div 
        className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-10"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${color}, transparent 70%)`
        }}
      />
      
      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <div className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${gradient} shadow-lg`}
               style={{ boxShadow: `0 4px 12px ${color}40` }}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-white">{pattern.confidence}%</div>
            <div className="text-xs text-white/50">Confidence</div>
          </div>
        </div>
        
        <h3 className="mb-2 text-lg font-semibold capitalize text-white">
          {pattern.type} Pattern
        </h3>
        
        <p className="mb-4 text-sm text-white/70 leading-relaxed">
          {pattern.description}
        </p>

        {/* What This Means for Beginner */}
        <div className="bg-white/5 border border-white/10 rounded-lg p-3 mb-4">
          <p className="text-xs text-white/60 mb-1 font-semibold">What This Means:</p>
          <p className="text-xs text-white/70 leading-relaxed">
            {pattern.type === "fomo" && "You tend to buy when stocks are rising fast (fear of missing out). This often leads to buying near peaks. Tip: Set strict entry criteria before the rally."}
            {pattern.type === "fear" && "You worry about losses more than gains. This can cause you to sell too early. Tip: Remember good investments take time - don't panic on small dips."}
            {pattern.type === "greed" && "You get too excited during bull runs and overcommit. This increases risk. Tip: Lock in profits at predetermined levels, don't wait for 'higher.'"}
            {pattern.type === "panic" && "You make rushed decisions during market crashes. This often means selling at the worst time. Tip: Have a plan BEFORE crashes - stick to it."}
            {pattern.type === "freeze" && "You avoid decisions when uncertain. Missing opportunities. Tip: Build conviction through research - analysis beats waiting."}
          </p>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-white/60">
            <span>How Often</span>
            <span className="font-semibold text-white">{pattern.frequency} times detected</span>
          </div>
          
          <Progress 
            value={(pattern.frequency / 10) * 100} 
            className="h-2"
            style={{
              background: `linear-gradient(90deg, ${color}40, ${color})`
            }}
          />
          
          <div className="flex items-center justify-between text-xs text-white/60">
            <span>Average Damage</span>
            <span className={`font-semibold ${pattern.avgImpact > 0 ? 'text-red-400' : 'text-green-400'}`}>
              {pattern.avgImpact > 0 ? '+' : ''}{pattern.avgImpact.toFixed(1)} points
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
