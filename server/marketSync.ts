// Market signals cache and normalization
interface MarketSignals {
  symbol: string;
  price: number;
  prevPrice: number;
  pctChange: number;
  volumeChange: number;
  volatility: number;
  sentimentScore: number; // -1 to +1
  socialScore: number; // 0 to 100
  vixLevel: number;
  timestamp: number;
}

// Mock market data generator (uses deterministic rules based on time)
function generateMockMarketData(symbol: string): MarketSignals {
  const now = Date.now();
  const minute = Math.floor(now / 60000);
  
  // Deterministic but varied based on symbol and time
  const seed = (symbol.charCodeAt(0) + minute) % 100;
  
  // Generate realistic price changes
  const basePrice = symbol === "RELIANCE" ? 2800 : 
                   symbol === "INFY" ? 3200 :
                   symbol === "TCS" ? 4100 : 3000;
  
  // Simulate realistic market movements
  const pctChange = ((seed - 50) / 50) * 2; // -2% to +2%
  const price = basePrice * (1 + pctChange / 100);
  const prevPrice = basePrice;
  
  const volumeChange = Math.random() * 150; // 0-150%
  const volatility = Math.abs(pctChange) + (Math.random() * 0.5);
  
  // Sentiment influenced by price change
  let sentimentScore = pctChange > 0.5 ? 0.3 : pctChange < -0.5 ? -0.4 : 0;
  sentimentScore += (Math.random() - 0.5) * 0.3;
  
  // Social score peaks during volatility
  const socialScore = Math.min(100, Math.abs(pctChange) * 30 + Math.random() * 40);
  
  // VIX inversely correlated with sentiment
  const vixLevel = sentimentScore < -0.3 ? 20 + Math.random() * 15 : 14 + Math.random() * 6;
  
  return {
    symbol,
    price,
    prevPrice,
    pctChange,
    volumeChange,
    volatility,
    sentimentScore,
    socialScore,
    vixLevel,
    timestamp: now
  };
}

// Cache for market data
const signalCache = new Map<string, { data: MarketSignals; cacheTime: number }>();
const CACHE_TTL = 5000; // 5 seconds

export function getMarketSignals(symbol: string = "RELIANCE"): MarketSignals {
  const cacheKey = symbol;
  const now = Date.now();
  
  const cached = signalCache.get(cacheKey);
  if (cached && now - cached.cacheTime < CACHE_TTL) {
    return cached.data;
  }
  
  const signals = generateMockMarketData(symbol);
  signalCache.set(cacheKey, { data: signals, cacheTime: now });
  return signals;
}

export { MarketSignals };
