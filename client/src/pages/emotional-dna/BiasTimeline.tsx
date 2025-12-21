import { motion } from "framer-motion";
import type { EmotionalEvent } from "@/lib/emotionalDNA";
import { getEmotionColor, getEmotionIcon, formatTimestamp } from "@/lib/emotionalDNA";

interface BiasTimelineProps {
  events: EmotionalEvent[];
}

export function BiasTimeline({ events }: BiasTimelineProps) {
  const sortedEvents = [...events].sort((a, b) => b.timestamp - a.timestamp).slice(0, 10);

  return (
    <div className="space-y-4">
      <h3 className="mb-4 text-lg font-semibold text-white">Bias Timeline</h3>
      
      <div className="relative space-y-6">
        <div className="absolute left-6 top-0 h-full w-0.5 bg-gradient-to-b from-indigo-500/50 via-purple-500/50 to-transparent" />
        
        {sortedEvents.map((event, index) => {
          const Icon = getEmotionIcon(event.emotion);
          const color = getEmotionColor(event.emotion);
          
          return (
            <motion.div
              key={`${event.timestamp}-${index}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="relative flex gap-4"
            >
              <div 
                className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 shadow-lg"
                style={{ 
                  backgroundColor: `${color}20`,
                  borderColor: color,
                  boxShadow: `0 0 20px ${color}40`
                }}
              >
                <Icon className="h-5 w-5" style={{ color }} />
              </div>
              
              <div className="flex-1 rounded-lg border border-white/10 bg-slate-900/50 p-4 backdrop-blur-sm hover:border-white/20 transition-all">
                <div className="mb-3 flex items-start justify-between gap-2">
                  <p className="text-sm text-white/90 leading-relaxed flex-1">{event.event}</p>
                  <span 
                    className="flex-shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold whitespace-nowrap"
                    style={{ 
                      backgroundColor: `${color}20`,
                      color: color
                    }}
                  >
                    {event.emotion.toUpperCase()}
                  </span>
                </div>

                {/* What It Means */}
                <div className="bg-white/5 rounded p-2 mb-2 border border-white/10">
                  <p className="text-xs text-white/60">
                    {event.emotion === "fomo" && "💨 You were chasing a rising stock - risky timing!"}
                    {event.emotion === "fear" && "😰 You wanted to sell due to worry - classic panic signal"}
                    {event.emotion === "greed" && "🤑 You were excited and over-committing"}
                    {event.emotion === "panic" && "⚡ Emergency reaction during market dip"}
                    {event.emotion === "freeze" && "❄️ Unable to decide - analysis paralysis"}
                  </p>
                </div>
                
                <div className="flex items-center justify-between text-xs text-white/50">
                  <span>{formatTimestamp(event.timestamp)}</span>
                  <span className={event.impact > 0 ? "text-red-400 font-semibold" : "text-green-400 font-semibold"}>
                    {event.impact > 0 ? '📉' : '📈'} {event.impact > 0 ? '+' : ''}{event.impact} pts
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
        
        {sortedEvents.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-white/50">No emotional events recorded yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
