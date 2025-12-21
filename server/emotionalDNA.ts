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

export function calculateStabilityScore(biasHistory: EmotionalEvent[]): number {
  if (biasHistory.length === 0) return 100;
  
  const recentEvents = biasHistory.slice(-10);
  const totalImpact = recentEvents.reduce((sum, event) => sum + Math.abs(event.impact), 0);
  const avgImpact = totalImpact / recentEvents.length;
  
  const stabilityScore = Math.max(0, Math.min(100, 100 - avgImpact * 2));
  return Math.round(stabilityScore);
}

export function detectPatterns(biasHistory: EmotionalEvent[]): EmotionalPattern[] {
  const emotionGroups: Record<EmotionType, EmotionalEvent[]> = {
    fear: [],
    greed: [],
    panic: [],
    fomo: [],
    freeze: []
  };
  
  biasHistory.forEach(event => {
    emotionGroups[event.emotion].push(event);
  });
  
  const patterns: EmotionalPattern[] = [];
  
  (Object.keys(emotionGroups) as EmotionType[]).forEach(emotion => {
    const events = emotionGroups[emotion];
    if (events.length > 0) {
      const avgImpact = events.reduce((sum, e) => sum + Math.abs(e.impact), 0) / events.length;
      const frequency = events.length;
      const confidence = Math.min(100, (frequency / biasHistory.length) * 100 + avgImpact);
      
      patterns.push({
        type: emotion,
        frequency,
        avgImpact: Math.round(avgImpact * 10) / 10,
        confidence: Math.round(confidence),
        description: getPatternDescription(emotion, frequency, avgImpact)
      });
    }
  });
  
  return patterns.sort((a, b) => b.confidence - a.confidence);
}

function getPatternDescription(emotion: EmotionType, frequency: number, avgImpact: number): string {
  const descriptions: Record<EmotionType, string> = {
    fear: `You show fear-based behavior ${frequency} times with ${avgImpact.toFixed(1)} avg impact. This suggests hesitation during market dips.`,
    greed: `Greed pattern detected ${frequency} times with ${avgImpact.toFixed(1)} impact. You may be overconfident during rallies.`,
    panic: `Panic selling attempted ${frequency} times, averaging ${avgImpact.toFixed(1)} impact. Quick emotional reactions detected.`,
    fomo: `FOMO buying pattern appears ${frequency} times with ${avgImpact.toFixed(1)} impact. You tend to buy during hype cycles.`,
    freeze: `Analysis paralysis occurred ${frequency} times with ${avgImpact.toFixed(1)} impact. Decision-making delays detected.`
  };
  
  return descriptions[emotion];
}

export function predictNextEmotion(biasHistory: EmotionalEvent[]): string {
  if (biasHistory.length === 0) {
    return "No emotional patterns detected yet. Continue building your profile.";
  }
  
  const recentEvents = biasHistory.slice(-5);
  const dominantEmotion = detectPatterns(recentEvents)[0];
  
  if (!dominantEmotion) {
    return "Emotional stability maintained. No major risks detected.";
  }
  
  const predictions: Record<EmotionType, string> = {
    fear: "⚠️ Warning: Fear pattern detected. You may hesitate on upcoming opportunities. Stay data-driven.",
    greed: "🎯 Alert: Greed tendency rising. Be cautious of overconfidence. Verify your thesis.",
    panic: "🚨 High Alert: Panic behavior identified. Avoid impulsive decisions during volatility.",
    fomo: "📊 Caution: FOMO pattern active. Resist late-stage entries. Wait for confirmation.",
    freeze: "🧊 Notice: Decision paralysis likely. Set clear rules to avoid missed opportunities."
  };
  
  return predictions[dominantEmotion.type];
}

export function updateWithEvent(dna: EmotionalDNA, eventData: Omit<EmotionalEvent, 'timestamp'>): EmotionalDNA {
  const newEvent: EmotionalEvent = {
    ...eventData,
    timestamp: Date.now()
  };
  
  const updatedHistory = [...dna.biasHistory, newEvent];
  
  return {
    ...dna,
    biasHistory: updatedHistory,
    stabilityScore: calculateStabilityScore(updatedHistory),
    patterns: detectPatterns(updatedHistory),
    prediction: predictNextEmotion(updatedHistory),
    riskLevel: calculateRiskLevel(updatedHistory)
  };
}

function calculateRiskLevel(biasHistory: EmotionalEvent[]): "low" | "medium" | "high" {
  const recentEvents = biasHistory.slice(-5);
  const highImpactEvents = recentEvents.filter(e => Math.abs(e.impact) > 10).length;
  
  if (highImpactEvents >= 3) return "high";
  if (highImpactEvents >= 1) return "medium";
  return "low";
}

export function toggleAutoCorrection(dna: EmotionalDNA): EmotionalDNA {
  return {
    ...dna,
    autoCorrection: !dna.autoCorrection
  };
}

export function createMockEmotionalDNA(): EmotionalDNA {
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  const hourMs = 60 * 60 * 1000;
  
  const mockEvents: EmotionalEvent[] = [
    // Week 1: Market volatility triggers fear
    { timestamp: now - dayMs * 21, event: "Nifty dropped 2.8% on global selloff. Reconsidered Reliance position.", emotion: "fear", impact: -6 },
    { timestamp: now - dayMs * 20, event: "RBI rate hike announced. Portfolio down ₹47,000. Watched closely.", emotion: "panic", impact: -8 },
    { timestamp: now - dayMs * 19, event: "Analyst downgrade on Tech Mahindra. Sold partial position.", emotion: "fear", impact: -5 },
    { timestamp: now - dayMs * 18, event: "Market bounced 1.2% on positive GDP data. Confidence restored.", emotion: "greed", impact: 3 },
    
    // Week 2: FOMO buying pattern
    { timestamp: now - dayMs * 17, event: "Infosys hit 52-week high. Friends bragging about gains. Bought more.", emotion: "fomo", impact: -11 },
    { timestamp: now - dayMs * 16, event: "Auto sector rallying. Bought Maruti without checking fundamentals.", emotion: "fomo", impact: -9 },
    { timestamp: now - dayMs * 15, event: "Energy stocks surging on oil recovery. Increased holding in NTPC.", emotion: "greed", impact: -7 },
    
    // Week 3: Freeze and recovery
    { timestamp: now - dayMs * 14, event: "Banking index confusing signals. Couldn't decide on ICICI Bank purchase.", emotion: "freeze", impact: -4 },
    { timestamp: now - dayMs * 13, event: "Dividend season started. Held positions for better payouts.", emotion: "greed", impact: 4 },
    { timestamp: now - dayMs * 12, event: "Corrected Reliance after breakout at ₹2,850. Good discipline.", emotion: "greed", impact: 6 },
    
    // Week 4: Recent activity
    { timestamp: now - dayMs * 10, event: "Pharma sector weakness. Worried about Sun Pharma exposure.", emotion: "fear", impact: -5 },
    { timestamp: now - dayMs * 8, event: "Checked portfolio 34 times during market hours. Anxiety high.", emotion: "panic", impact: -10 },
    { timestamp: now - dayMs * 6, event: "Finance minister speech bullish on infrastructure. Bought L&T aggressively.", emotion: "fomo", impact: -8 },
    { timestamp: now - dayMs * 5, event: "Sector rotation from Tech to Finance. Shifted ₹2L into HDFC Bank.", emotion: "greed", impact: -6 },
    { timestamp: now - dayMs * 3, event: "Earnings season disappointment. Reduced speculative positions.", emotion: "fear", impact: -4 },
    { timestamp: now - dayMs * 2, event: "Recovery rally. FOMO to buy back Infosys. Resisted and waited.", emotion: "freeze", impact: -3 },
    { timestamp: now - dayMs * 1, event: "Interest rate cut expectations. Added to quality midcaps.", emotion: "greed", impact: 5 },
    { timestamp: now - dayMs * 0.5, event: "Portfolio rebalancing completed. Taking calculated risks.", emotion: "greed", impact: 2 },
    { timestamp: now - dayMs * 0.1, event: "Market stability observed. Feeling more confident about strategy.", emotion: "greed", impact: 3 }
  ];
  
  return {
    stabilityScore: calculateStabilityScore(mockEvents),
    biasHistory: mockEvents,
    patterns: detectPatterns(mockEvents),
    prediction: predictNextEmotion(mockEvents),
    autoCorrection: false,
    riskLevel: calculateRiskLevel(mockEvents)
  };
}

export function shouldCorrect(dna: EmotionalDNA, proposedAction: string): { shouldBlock: boolean; reason: string } {
  if (!dna.autoCorrection) {
    return { shouldBlock: false, reason: "" };
  }
  
  const actionLower = proposedAction.toLowerCase();
  const recentEmotion = dna.biasHistory.length > 0 ? dna.biasHistory[dna.biasHistory.length - 1].emotion : null;
  
  if ((actionLower.includes("sell") || actionLower.includes("exit")) && (recentEmotion === "fear" || recentEmotion === "panic")) {
    return {
      shouldBlock: true,
      reason: "🛡️ AUTO-CORRECTION: Your Emotional DNA shows panic selling tendency. This appears to be an emotional decision, not rational. Consider holding."
    };
  }
  
  if ((actionLower.includes("buy") || actionLower.includes("enter")) && recentEmotion === "fomo") {
    return {
      shouldBlock: true,
      reason: "🛡️ AUTO-CORRECTION: FOMO detected in your pattern. You tend to buy late during hype. Wait for confirmation."
    };
  }
  
  if (dna.riskLevel === "high") {
    return {
      shouldBlock: true,
      reason: "⚠️ AUTO-CORRECTION: Your emotional stability is currently low. Consider taking a break before making decisions."
    };
  }
  
  return { shouldBlock: false, reason: "✅ Your Emotional DNA is stable. Safe to proceed." };
}
