import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import type { EmotionalEvent } from "@/lib/emotionalDNA";
import { getEmotionColor, formatDate } from "@/lib/emotionalDNA";

interface DNAChartProps {
  events: EmotionalEvent[];
}

export function DNAChart({ events }: DNAChartProps) {
  const sortedEvents = [...events].sort((a, b) => a.timestamp - b.timestamp);
  
  const chartData = sortedEvents.map(event => ({
    date: formatDate(event.timestamp),
    timestamp: event.timestamp,
    impact: Math.abs(event.impact),
    emotion: event.emotion,
    event: event.event,
    rawImpact: event.impact
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const color = getEmotionColor(data.emotion);
      
      return (
        <div className="rounded-lg border border-white/20 bg-slate-900/95 p-3 shadow-xl backdrop-blur-sm">
          <p className="mb-1 font-semibold text-white">{data.event}</p>
          <p className="mb-1 text-xs text-white/60">{data.date}</p>
          <p 
            className="text-sm font-semibold capitalize"
            style={{ color }}
          >
            {data.emotion} • Impact: {data.rawImpact}
          </p>
        </div>
      );
    }
    return null;
  };

  if (chartData.length === 0) {
    return (
      <div className="flex h-80 items-center justify-center rounded-xl border border-white/10 bg-slate-900/50">
        <p className="text-white/50">No data to display</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/50 p-6 backdrop-blur-sm">
        <h3 className="mb-4 text-lg font-semibold text-white">Emotional Impact Timeline</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="impactGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
            <XAxis 
              dataKey="date" 
              stroke="#ffffff50"
              tick={{ fill: '#ffffff70', fontSize: 12 }}
            />
            <YAxis 
              stroke="#ffffff50"
              tick={{ fill: '#ffffff70', fontSize: 12 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="impact" 
              stroke="#8b5cf6" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#impactGradient)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="rounded-xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/50 p-6 backdrop-blur-sm">
        <h3 className="mb-4 text-lg font-semibold text-white">Emotion Distribution</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
            <XAxis 
              dataKey="date" 
              stroke="#ffffff50"
              tick={{ fill: '#ffffff70', fontSize: 12 }}
            />
            <YAxis 
              stroke="#ffffff50"
              tick={{ fill: '#ffffff70', fontSize: 12 }}
              label={{ value: 'Impact Magnitude', angle: -90, position: 'insideLeft', fill: '#ffffff70' }}
            />
            <Tooltip content={<CustomTooltip />} />
            {['fear', 'greed', 'panic', 'fomo', 'freeze'].map((emotion) => {
              const emotionData = chartData.filter(d => d.emotion === emotion);
              if (emotionData.length === 0) return null;
              
              return (
                <Line
                  key={emotion}
                  type="monotone"
                  dataKey="impact"
                  data={emotionData}
                  stroke={getEmotionColor(emotion as any)}
                  strokeWidth={2}
                  dot={{ fill: getEmotionColor(emotion as any), r: 4 }}
                  name={emotion}
                />
              );
            })}
          </LineChart>
        </ResponsiveContainer>
        
        <div className="mt-4 flex flex-wrap gap-4">
          {['fear', 'greed', 'panic', 'fomo', 'freeze'].map((emotion) => {
            const count = chartData.filter(d => d.emotion === emotion).length;
            if (count === 0) return null;
            
            return (
              <div key={emotion} className="flex items-center gap-2">
                <div 
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: getEmotionColor(emotion as any) }}
                />
                <span className="text-sm capitalize text-white/70">
                  {emotion} ({count})
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
