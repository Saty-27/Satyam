export interface FAQItem {
  id: number;
  question: string;
  keywords: string[];
  answer: string;
  category: string;
}

export const faqData: FAQItem[] = [
  {
    id: 1,
    question: "My portfolio suddenly dropped today... why did this happen?",
    keywords: ["portfolio", "dropped", "fell", "sudden", "why"],
    answer: "A sudden drop in a single day is rarely about the specific companies you own and more often about broader market sentiment. This can be triggered by external factors such as weak global market cues, sudden geopolitical tensions, changes in oil prices, or institutional selling (FIIs pulling out money). In the short term, the market is a voting machine driven by fear and greed.",
    category: "Market Volatility"
  },
  {
    id: 2,
    question: "I saw my stocks fall by 3% in one day, should I be worried?",
    keywords: ["3%", "fluctuation", "worried", "volatility", "worried"],
    answer: "A 3% fluctuation in a single day is technically within the normal volatility range for equity markets, specifically for mid-cap and small-cap stocks. Unlike fixed deposits, equities do not move in a straight line. If you check the historical data of any multi-bagger stock, you will find numerous days where it fell 3-5%. Worrying about daily percentage changes can lead to impulsive decisions.",
    category: "Market Volatility"
  },
  {
    id: 3,
    question: "My portfolio value went up today! Does this mean the market is doing well?",
    keywords: ["portfolio", "up", "green", "market", "doing well"],
    answer: "Seeing green is validating, but it doesn't always mean the entire economy is booming. It could mean that the specific sectors you are invested in (e.g., Banking or IT) saw a relief rally, or that liquidity is flowing into the market. Sometimes, a portfolio rises simply because it was oversold previously. Enjoy the gains, but remain grounded.",
    category: "Market Understanding"
  },
  {
    id: 4,
    question: "Why is my money going down even though I invested safely?",
    keywords: ["money", "going down", "safely", "safe", "invested"],
    answer: "This is a common misconception about 'safety.' If you invested in large-cap stocks or index funds, they are 'safe' in terms of long-term reliability and low risk of bankruptcy, not in terms of daily price stability. Even the safest stocks fluctuate due to market cycles, interest rate changes, and economic data. True safety in equity is measured in years (5+).",
    category: "Investment Safety"
  },
  {
    id: 5,
    question: "My SIP is showing negative returns... is this normal?",
    keywords: ["sip", "negative", "returns", "normal"],
    answer: "Yes, this is extremely normal and actually beneficial in the early stages. When your SIP returns are negative, it means the market prices are low. Since you are continuing to invest a fixed amount, you are buying more units of the mutual fund at these cheaper prices. This concept is called Rupee Cost Averaging. When the market eventually turns around, these accumulated units will compound faster.",
    category: "SIP Strategy"
  },
  {
    id: 6,
    question: "Yesterday my portfolio was green, today it's red. Why is it fluctuating so much?",
    keywords: ["fluctuating", "green", "red", "yesterday", "today"],
    answer: "Stock prices change every second while the market is open. These fluctuations are driven by millions of buyers and sellers reacting to news, rumors, and data in real-time. If the market is in a period of uncertainty (high volatility), you will see 'seesaw' movement where prices swing back and forth aggressively.",
    category: "Market Volatility"
  },
  {
    id: 7,
    question: "Is the market crashing? My investments suddenly fell.",
    keywords: ["crashing", "crash", "fell", "suddenly"],
    answer: "It is important to distinguish between a 'dip', a 'correction', and a 'crash'. A dip is a small fall (2-5%). A correction is a healthy decline of around 10% that removes froth from the market. A crash is typically a sudden drop of 20% or more driven by a crisis. Most of the time, what investors fear is a crash is actually just a healthy correction.",
    category: "Market Conditions"
  },
  {
    id: 8,
    question: "Should I sell my stocks now before I lose more?",
    keywords: ["sell", "lose", "should i", "exit", "loss"],
    answer: "Selling during a drop is the number one destroyer of investor wealth. When you see a loss on your screen, it is a 'notional loss' (paper loss). The moment you sell, you convert it into a 'real loss' that you cannot recover from. Historically, every market drop has been followed by a recovery that eventually exceeds the previous highs.",
    category: "Emotional Control"
  },
  {
    id: 9,
    question: "My portfolio increased a lot today - should I invest more?",
    keywords: ["increased", "lot", "invest more", "fomo", "more"],
    answer: "Be careful of 'FOMO' (Fear Of Missing Out). Investing heavily just because the market jumped today often leads to buying at expensive valuations. This is called 'chasing performance.' The best time to invest is usually when the market is boring or fearful, not when it is euphoric. Stick to your defined asset allocation.",
    category: "Emotional Control"
  },
  {
    id: 10,
    question: "I'm scared because my portfolio dipped 5% this week... what should I do?",
    keywords: ["scared", "dipped", "5%", "fear", "what should"],
    answer: "Fear is a biological response to loss, but successful investing requires overriding this instinct. A 5% dip in a week is standard behavior during earnings seasons or global stress. The best action is usually inaction. Review your portfolio: do you own quality companies? If yes, treat this 5% dip as a discount sale.",
    category: "Emotional Control"
  },
  {
    id: 11,
    question: "Why does my portfolio keep going up and down every day?",
    keywords: ["up and down", "every day", "keep", "fluctuation"],
    answer: "This is the nature of a liquid market. Unlike real estate, where you don't see the price change daily, stocks are marked-to-market every second. The fluctuation is simply the price of liquidity—the ability to buy or sell instantly comes with the side effect of visible volatility.",
    category: "Market Volatility"
  },
  {
    id: 12,
    question: "My profits turned into losses - what happened today?",
    keywords: ["profits", "losses", "turned", "what happened"],
    answer: "Seeing green turn to red can be frustrating. This reversal usually happens if the market opens high on optimism but faces selling pressure later in the day due to profit-booking or negative news flow from European or US markets. It is a reminder that paper profits are fleeting.",
    category: "Market Volatility"
  },
  {
    id: 13,
    question: "I saw a big jump in my portfolio. Is this just temporary?",
    keywords: ["big jump", "temporary", "jump", "lasting"],
    answer: "Sharp, sudden jumps are often reactions to specific news events (like a tax cut or good inflation data). While the new price level might hold, markets rarely go up in a vertical line. Expect some 'cooling off' or minor profit-booking in the following days.",
    category: "Market Psychology"
  },
  {
    id: 14,
    question: "Should I pause my SIP since my portfolio is negative right now?",
    keywords: ["pause", "sip", "negative", "should i pause"],
    answer: "Pausing your SIP now is the exact opposite of what you should do. SIPs work best when they collect units during market lows. If you stop now, you stop buying 'cheap' and will likely restart when markets are expensive again. Continue the SIP to lower your average cost.",
    category: "SIP Strategy"
  },
  {
    id: 15,
    question: "My portfolio fell after I added a new stock - did I make a mistake?",
    keywords: ["new stock", "fell", "mistake", "bad decision"],
    answer: "Buying a stock right before it falls is simply bad luck with timing, not necessarily a bad investment decision. Even the best investors cannot predict short-term movements. If your research on the company was solid, the price drop is irrelevant to the company's long-term value.",
    category: "Investment Decisions"
  },
  {
    id: 16,
    question: "I got happy seeing green today... is this a good time to invest more?",
    keywords: ["happy", "green", "invest more", "good time"],
    answer: "Emotional investing is risky. When you are happy (euphoria), you tend to underestimate risk. Investing on green days usually means paying a premium. A disciplined investor invests according to a schedule or when valuations are low, rather than when emotions are high.",
    category: "Emotional Control"
  },
  {
    id: 17,
    question: "My portfolio has been falling for 3 days straight. Is something wrong with the market?",
    keywords: ["falling", "days", "straight", "wrong with market"],
    answer: "Three days is a blink of an eye in financial markets. Markets can have 'losing streaks' that last for weeks during bearish phases. It doesn't necessarily mean the market is broken; it implies that currently, sellers are more aggressive than buyers. Look at market trends over 200-day moving averages.",
    category: "Market Perspective"
  },
  {
    id: 18,
    question: "Why do some of my stocks go up while others go down at the same time?",
    keywords: ["some up", "some down", "divergence", "sector rotation"],
    answer: "This divergence is the result of 'Sector Rotation' and company-specific factors. For instance, rising interest rates might hurt Real Estate stocks but help Banking stocks. This is why you diversify—so that when one engine of your portfolio slows down, another speeds up.",
    category: "Portfolio Management"
  },
  {
    id: 19,
    question: "My overall returns fell but some stocks are still positive. How?",
    keywords: ["overall returns", "fell", "some positive", "weighted"],
    answer: "Your portfolio return is a 'weighted average.' If you have a large amount of money invested in a stock that fell 5%, and a small amount in a stock that rose 10%, your overall portfolio will still be negative. The performance of your largest holdings dominates the portfolio.",
    category: "Portfolio Analysis"
  },
  {
    id: 20,
    question: "I feel anxious seeing red every day... is this market sentiment bad right now?",
    keywords: ["anxious", "red", "sentiment", "bearish"],
    answer: "Continuous red days suggest a 'Bearish' sentiment where investors are pessimistic about the near future. However, your anxiety is a personal signal. It indicates that your exposure to equity might be higher than your emotional tolerance allows. You might need to rebalance your portfolio.",
    category: "Emotional Control"
  },
  {
    id: 21,
    question: "My investment grew a lot today is it because of news?",
    keywords: ["grew", "because of news", "news driven"],
    answer: "Most sharp movements are news-driven. It could be macroeconomic news (GDP data, inflation cooling), sectoral news (PLI schemes), or company-specific news (strong quarterly results, new contract wins). In the age of algorithmic trading, news is priced into stocks within milliseconds.",
    category: "Market Drivers"
  },
  {
    id: 22,
    question: "The market seems unstable. Should I wait before investing more?",
    keywords: ["unstable", "wait", "before investing", "stable"],
    answer: "Waiting for the market to stabilize is a trap. By the time the market looks 'stable' and 'safe,' prices will likely have already recovered. The most profitable investments are often made when the market feels unstable and scary. Use a Systematic Transfer Plan to spread investment over time.",
    category: "Investment Strategy"
  },
  {
    id: 23,
    question: "My portfolio is not moving much... is this normal?",
    keywords: ["not moving", "consolidation", "sideways", "normal"],
    answer: "Yes, this is called a 'sideways market' or 'consolidation.' Markets do not trend up or down all the time; they spend a lot of time doing nothing while digesting previous gains or losses. This phase tests an investor's patience more than their courage. It is usually a period of accumulation.",
    category: "Market Conditions"
  },
  {
    id: 24,
    question: "Why did my stock suddenly shoot up today?",
    keywords: ["shoot up", "suddenly", "surge", "up today"],
    answer: "Sudden upward surges are often triggered by 'positive surprises.' This could be an earnings report that beat estimates, a merger/acquisition announcement, a regulatory approval, or a large block deal. Volume analysis usually confirms if big players are entering the stock.",
    category: "Stock Drivers"
  },
  {
    id: 25,
    question: "I'm feeling scared seeing losses. Should I stop investing?",
    keywords: ["scared", "losses", "stop investing", "fear"],
    answer: "Stopping now validates the fear and locks in failure. If you stop investing, you lose the only tool that recovers losses: time and compounding. Instead of stopping, consider reviewing what you are invested in. Moving to safer index funds might reduce fear without forcing you to exit.",
    category: "Emotional Control"
  },
  {
    id: 26,
    question: "Should I shift to safer investments because my portfolio went down?",
    keywords: ["safer", "shift", "went down", "rebalancing"],
    answer: "Shifting assets after a drop is reactionary. If you sell equity now to buy fixed deposits, you are selling low and buying an asset with low returns. This makes it mathematically very hard to recover your original capital. The time to shift to safe assets is when the market is high.",
    category: "Portfolio Management"
  },
  {
    id: 27,
    question: "Why does my portfolio fall when news seems positive?",
    keywords: ["fall", "positive", "news", "discounting"],
    answer: "The market is a 'discounting mechanism,' meaning it looks into the future. If positive news was widely expected, investors likely bought before the news broke. When the news is officially announced, they sell to book profits. This phenomenon is famously known as 'Buy the rumor, sell the news.'",
    category: "Market Psychology"
  },
  {
    id: 28,
    question: "My returns went from +10% to +2% in a week... what caused this drop?",
    keywords: ["returns", "drop", "drawdown", "+10%", "+2%"],
    answer: "This is known as a 'drawdown.' It can be painful to watch profits evaporate. This is usually caused by a sharp market correction where valuations reset. Remember, unrealized profit is not yours until you book it. However, if the underlying assets are good, these profits often return and grow as the market cycle resumes.",
    category: "Portfolio Analysis"
  }
];

export function matchFAQ(userInput: string): FAQItem | null {
  const lowerInput = userInput.toLowerCase();
  
  for (const faq of faqData) {
    // Check if any keyword is in the user input
    const hasMatch = faq.keywords.some(keyword => 
      lowerInput.includes(keyword.toLowerCase())
    );
    
    if (hasMatch) {
      return faq;
    }
  }
  
  return null;
}
