export interface EmotionalGameData {
  reactionTimes: number[];
  panicClicks: number;
  fomoChoices: number;
  greedChoices: number;
  freezeMoments: number;
  stabilityMoves: number;
  totalMoves: number;
  score: number;
  gameDate: number;
}

export function calculateGameEmotionalProfile(gameData: EmotionalGameData): {
  panicPercentage: number;
  fomoPercentage: number;
  greedPercentage: number;
  stabilityPercentage: number;
  avgReactionTime: number;
  personalityType: string;
} {
  const total = gameData.totalMoves || 1;
  const panicPercent = Math.round((gameData.panicClicks / total) * 100);
  const fomoPercent = Math.round((gameData.fomoChoices / total) * 100);
  const greedPercent = Math.round((gameData.greedChoices / total) * 100);
  const stabilityPercent = Math.round((gameData.stabilityMoves / total) * 100);
  const avgReaction = gameData.reactionTimes.length > 0 
    ? Math.round(gameData.reactionTimes.reduce((a, b) => a + b, 0) / gameData.reactionTimes.length)
    : 0;

  let personalityType = "Balanced Trader";
  if (panicPercent > 40) personalityType = "Panic-Prone Trader";
  else if (fomoPercent > 40) personalityType = "FOMO Susceptible";
  else if (greedPercent > 40) personalityType = "Greed-Driven Investor";
  else if (stabilityPercent > 60) personalityType = "Zen Master";

  return {
    panicPercentage: panicPercent,
    fomoPercentage: fomoPercent,
    greedPercentage: greedPercent,
    stabilityPercentage: stabilityPercent,
    avgReactionTime: avgReaction,
    personalityType
  };
}

export function generateAICoachingTips(profile: ReturnType<typeof calculateGameEmotionalProfile>): string[] {
  const tips: string[] = [];

  if (profile.panicPercentage > 30) {
    tips.push("🛑 High panic detected. Practice slow breathing before trades. Your impulses cost money.");
  }
  if (profile.fomoPercentage > 30) {
    tips.push("⚠️ FOMO bias strong. This is how hype traps you. Wait for confirmation before entering.");
  }
  if (profile.greedPercentage > 30) {
    tips.push("💰 Greed shortcuts detected. Remember: slow and steady wins. Don't overshoot.");
  }
  if (profile.stabilityPercentage > 60) {
    tips.push("✨ Excellent stability! Your patient approach beats the market hype.");
  }
  if (profile.avgReactionTime < 200) {
    tips.push("⚡ Very fast reactions - good for reflexes, but slow down on real trades. Think before you buy.");
  }
  if (profile.avgReactionTime > 800) {
    tips.push("🤔 Slow reactions detected. This is freeze/paralysis. Set clear decision rules.");
  }

  return tips.length > 0 ? tips : ["💡 Play again to build your profile and get personalized coaching."];
}

export function mapGameToEmotionalDNA(gameData: EmotionalGameData): {
  event: string;
  emotion: "fear" | "greed" | "panic" | "fomo" | "freeze";
  impact: number;
} {
  const dominantEmotion: "fear" | "greed" | "panic" | "fomo" | "freeze" = 
    gameData.panicClicks > gameData.fomoChoices && gameData.panicClicks > gameData.greedChoices ? "panic" :
    gameData.fomoChoices > gameData.greedChoices ? "fomo" :
    gameData.greedChoices > 0 ? "greed" :
    gameData.freezeMoments > gameData.totalMoves * 0.3 ? "freeze" : "fear";

  const impactScore = Math.round((gameData.score - 500) / 10);

  return {
    event: `Played Emotional Market Labyrinth - Score: ${gameData.score}. Dominant: ${dominantEmotion}`,
    emotion: dominantEmotion,
    impact: Math.max(-20, Math.min(20, impactScore))
  };
}
