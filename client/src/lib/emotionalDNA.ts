import { Brain, AlertTriangle, Zap, Eye, Snowflake } from "lucide-react";

export type EmotionType = "fear" | "greed" | "panic" | "fomo" | "freeze";

export interface EmotionalEvent {
  timestamp: number;
  event: string;
  emotion: EmotionType;
  impact: number;
}

export interface EmotionalPattern {
  type: EmotionType;
  frequency: number;
  avgImpact: number;
  confidence: number;
  description: string;
}

export interface EmotionalDNA {
  stabilityScore: number;
  biasHistory: EmotionalEvent[];
  patterns: EmotionalPattern[];
  prediction: string;
  autoCorrection: boolean;
  riskLevel: "low" | "medium" | "high";
}

export function getEmotionColor(emotion: EmotionType): string {
  const colors: Record<EmotionType, string> = {
    fear: "#fbbf24", // amber
    greed: "#10b981", // green
    panic: "#ef4444", // red
    fomo: "#8b5cf6", // purple
    freeze: "#3b82f6"  // blue
  };
  return colors[emotion];
}

export function getEmotionIcon(emotion: EmotionType) {
  const icons: Record<EmotionType, typeof Brain> = {
    fear: AlertTriangle,
    greed: Zap,
    panic: AlertTriangle,
    fomo: Eye,
    freeze: Snowflake
  };
  return icons[emotion];
}

export function getEmotionGradient(emotion: EmotionType): string {
  const gradients: Record<EmotionType, string> = {
    fear: "from-amber-500 to-orange-600",
    greed: "from-green-500 to-emerald-600",
    panic: "from-red-500 to-rose-600",
    fomo: "from-purple-500 to-violet-600",
    freeze: "from-blue-500 to-cyan-600"
  };
  return gradients[emotion];
}

export function getRiskLevelColor(riskLevel: "low" | "medium" | "high"): string {
  const colors = {
    low: "#10b981",    // green
    medium: "#f59e0b", // amber
    high: "#ef4444"    // red
  };
  return colors[riskLevel];
}

export function getRiskLevelText(riskLevel: "low" | "medium" | "high"): string {
  const text = {
    low: "Low Risk",
    medium: "Medium Risk",
    high: "High Risk"
  };
  return text[riskLevel];
}

export function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  
  if (diffDays === 0) {
    return "Today";
  } else if (diffDays === 1) {
    return "Yesterday";
  } else if (diffDays < 7) {
    return `${diffDays} days ago`;
  } else if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
  } else {
    const months = Math.floor(diffDays / 30);
    return `${months} month${months > 1 ? 's' : ''} ago`;
  }
}

export function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  });
}

export function getStabilityScoreColor(score: number): string {
  if (score >= 75) return "#10b981"; // green
  if (score >= 50) return "#f59e0b"; // amber
  return "#ef4444"; // red
}

export function getStabilityScoreLabel(score: number): string {
  if (score >= 80) return "Excellent";
  if (score >= 65) return "Good";
  if (score >= 50) return "Fair";
  if (score >= 35) return "Poor";
  return "Critical";
}

// Mock fallback data for when API fails
export function getMockEmotionalDNA(): EmotionalDNA {
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  
  return {
    stabilityScore: 68,
    biasHistory: [
      { timestamp: now - dayMs * 7, event: "Market dip triggered fear", emotion: "fear", impact: -8 },
      { timestamp: now - dayMs * 5, event: "FOMO buy on trending stock", emotion: "fomo", impact: -10 },
      { timestamp: now - dayMs * 3, event: "Panic checked portfolio", emotion: "panic", impact: -12 },
      { timestamp: now - dayMs * 1, event: "Greedy position sizing", emotion: "greed", impact: -6 }
    ],
    patterns: [
      {
        type: "fomo",
        frequency: 4,
        avgImpact: 10.5,
        confidence: 78,
        description: "You tend to buy late during hype cycles"
      },
      {
        type: "panic",
        frequency: 2,
        avgImpact: 11.0,
        confidence: 65,
        description: "Quick emotional reactions detected during volatility"
      }
    ],
    prediction: "⚠️ FOMO pattern active. Resist late-stage entries.",
    autoCorrection: false,
    riskLevel: "medium"
  };
}
