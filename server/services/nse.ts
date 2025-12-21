import axios from "axios";

const headers = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  "Accept": "*/*",
  "Accept-Language": "en-US,en;q=0.9",
  "Referer": "https://www.nseindia.com/",
  "X-Requested-With": "XMLHttpRequest",
};

const client = axios.create({ timeout: 10000, headers });

async function fetchNSE(url: string, retries = 2): Promise<any> {
  try {
    // Establish session first
    await client.get("https://www.nseindia.com/", { headers });
    // Then fetch data
    const res = await client.get(url, { headers });
    return res.data;
  } catch (e: any) {
    if (retries > 0) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return fetchNSE(url, retries - 1);
    }
    console.error("NSE fetch failed:", e.message);
    return null;
  }
}

export async function getMarketData() {
  try {
    const [indices, gainers, losers, fii] = await Promise.all([
      fetchNSE("https://www.nseindia.com/api/allIndices"),
      fetchNSE("https://www.nseindia.com/api/live-analysis-variations?index=gainers"),
      fetchNSE("https://www.nseindia.com/api/live-analysis-variations?index=losers"),
      fetchNSE("https://www.nseindia.com/api/fiidiiTradeHistory?type=equity"),
    ]);

    const nifty50 = indices?.data?.find((i: any) => i.index === "NIFTY 50");
    const sensex = indices?.data?.find((i: any) => i.index === "SENSEX");
    const bankNifty = indices?.data?.find((i: any) => i.index === "NIFTY BANK");
    const vix = indices?.data?.find((i: any) => i.index === "INDIA VIX");

    return {
      indices: {
        nifty50: {
          price: parseFloat(nifty50?.last || 0),
          change: parseFloat(nifty50?.variation || 0),
          changePercent: parseFloat(nifty50?.percentchange || 0),
        },
        sensex: {
          price: parseFloat(sensex?.last || 0),
          change: parseFloat(sensex?.variation || 0),
          changePercent: parseFloat(sensex?.percentchange || 0),
        },
        bankNifty: {
          price: parseFloat(bankNifty?.last || 0),
          change: parseFloat(bankNifty?.variation || 0),
          changePercent: parseFloat(bankNifty?.percentchange || 0),
        },
        vix: {
          price: parseFloat(vix?.last || 0),
          change: parseFloat(vix?.variation || 0),
          changePercent: parseFloat(vix?.percentchange || 0),
        },
      },
      topGainers: (gainers?.data || []).slice(0, 5),
      topLosers: (losers?.data || []).slice(0, 5),
      fiiDii: fii?.data?.slice(0, 7) || [],
    };
  } catch (error) {
    console.error("Error fetching market data:", error);
    return null;
  }
}
