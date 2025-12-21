import type { Express } from "express";
import { createServer, type Server } from "http";
import { 
  getCompanyData, 
  getEnhancedMarketData,
  getChatResponse,
  getCompanyIntelligence,
  getCompanyHistoricalData,
  getCompanyFinancialHealth,
  getCompanyPeerComparison,
  getCompanyShareholding,
  getCompanyRisks,
  getCompanyInnovation,
  getCompanyDividends,
  getCompanyEvents,
  getCompanyTechnical,
  generateCompanyIntelligencePacket
} from "./mockData";
import type { PortfolioAnalysis, TaxCalculationResult } from "@shared/schema";
import { taxCalculationInputSchema } from "@shared/schema";
import { getEmotionalDNA, setEmotionalDNA } from "./storage";
import { updateWithEvent, toggleAutoCorrection } from "./emotionalDNA";
import { mapGameToEmotionalDNA, type EmotionalGameData } from "./gameEmotions";
import { getMarketSignals } from "./marketSync";
import { generateGameGrid } from "./gameRules";
import { getCompany, getAllCompanies, searchCompanies } from "./companiesData";
// NSE integration - uncomment after installing axios with --legacy-peer-deps
// import { getMarketData as getLiveMarketData } from "./services/nse";

interface AIQueryResponse {
  jsonResponse: {
    summary: string;
    context: Record<string, any>;
    scores: Record<string, number>;
    charts: Record<string, any>;
    moves: Array<any>;
    execution?: Record<string, any>;
    warnings: string[];
    actions: Array<any>;
  };
  humanText: string;
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Company sentiment endpoint
  app.get("/api/company/:name", (req, res) => {
    const companyName = req.params.name;
    const companyData = getCompanyData(companyName);
    
    if (!companyData) {
      return res.status(404).json({ error: "Company not found" });
    }
    
    res.json(companyData);
  });

  // Enhanced market data endpoint
  app.get("/api/market/enhanced", (req, res) => {
    const data = getEnhancedMarketData();
    res.json(data);
  });

  // Company intelligence endpoint
  app.get("/api/intelligence/:symbol", (req, res) => {
    const symbol = req.params.symbol;
    
    let intelligence = getCompanyIntelligence(symbol);
    
    if (!intelligence) {
      const company = getCompany(symbol.toUpperCase());
      if (company) {
        intelligence = {
          core: {
            name: company.name,
            symbol: company.ticker,
            sentiment: company.sentiment as any,
            sentimentScore: company.sentiment === 'Bullish' ? 0.8 : company.sentiment === 'Bearish' ? 0.2 : 0.5,
            emoji: company.emoji,
            currentPrice: company.currentPrice,
            priceChange: company.priceChange,
            priceChangePercent: company.priceChangePercent,
          },
          overview: {
            marketCap: company.marketCap,
            sector: company.sector,
            industry: company.industry,
            summary: company.summary,
          },
          highlights: company.highlights,
          keyMetrics: company.keyMetrics,
          businessSegments: company.businessSegments,
          strengths: company.strengths,
          weaknesses: company.weaknesses,
          opportunities: company.opportunities,
          threats: company.threats,
          valuation: company.valuation,
          investmentRating: company.investmentRating,
          riskLevel: company.riskLevel,
        };
      }
    }
    
    res.json(intelligence || { error: "Not found" });
  });

  // Intelligence sub-endpoints
  app.get("/api/intelligence/:symbol/peers", (req, res) => {
    const data = getCompanyPeerComparison(req.params.symbol);
    res.json(data || { error: "Not found" });
  });

  app.get("/api/intelligence/:symbol/shareholding", (req, res) => {
    const data = getCompanyShareholding(req.params.symbol);
    res.json(data || { error: "Not found" });
  });

  app.get("/api/intelligence/:symbol/risks", (req, res) => {
    const data = getCompanyRisks(req.params.symbol);
    res.json(data || { error: "Not found" });
  });

  app.get("/api/intelligence/:symbol/innovation", (req, res) => {
    const data = getCompanyInnovation(req.params.symbol);
    res.json(data || { error: "Not found" });
  });

  app.get("/api/intelligence/:symbol/events", (req, res) => {
    const data = getCompanyEvents(req.params.symbol);
    res.json(data || { error: "Not found" });
  });

  app.get("/api/intelligence/:symbol/dividends", (req, res) => {
    const data = getCompanyDividends(req.params.symbol);
    res.json(data || { error: "Not found" });
  });

  app.get("/api/intelligence/:symbol/technical", (req, res) => {
    const data = getCompanyTechnical(req.params.symbol);
    res.json(data || { error: "Not found" });
  });

  // All companies endpoint
  app.get("/api/companies", (req, res) => {
    const companies = getAllCompanies();
    res.json({ companies });
  });

  // Search companies endpoint
  app.get("/api/companies/search", (req, res) => {
    const q = req.query.q as string;
    const results = searchCompanies(q || "");
    res.json({ results });
  });

  // Chat endpoint
  app.post("/api/chat", (req, res) => {
    const message = req.body.message || "";
    const response = getChatResponse(message);
    res.json({ response });
  });

  // Emotional DNA endpoints
  app.get("/api/emotional-dna", (req, res) => {
    const dna = getEmotionalDNA();
    res.json(dna);
  });

  app.post("/api/emotional-dna", (req, res) => {
    const dna = req.body;
    setEmotionalDNA(dna);
    res.json({ success: true, dna });
  });

  app.post("/api/emotional-event", (req, res) => {
    const { event } = req.body;
    updateWithEvent(event);
    res.json({ success: true });
  });

  app.post("/api/auto-correction/toggle", (req, res) => {
    const result = toggleAutoCorrection();
    res.json(result);
  });

  // Market signals endpoint
  app.get("/api/market-signals", (req, res) => {
    const signals = getMarketSignals();
    res.json(signals);
  });

  // Game endpoints
  app.get("/api/game/grid", (req, res) => {
    const grid = generateGameGrid();
    res.json(grid);
  });

  app.post("/api/game/submit", (req, res) => {
    const { selections } = req.body;
    const emotionalMap = mapGameToEmotionalDNA(selections as EmotionalGameData);
    res.json(emotionalMap);
  });

  // Company data endpoints
  app.get("/api/company/:symbol/history", (req, res) => {
    const data = getCompanyHistoricalData(req.params.symbol);
    res.json(data);
  });

  app.get("/api/company/:symbol/financial", (req, res) => {
    const data = getCompanyFinancialHealth(req.params.symbol);
    res.json(data);
  });

  app.get("/api/company/:symbol/peers", (req, res) => {
    const data = getCompanyPeerComparison(req.params.symbol);
    res.json(data);
  });

  app.get("/api/company/:symbol/shareholding", (req, res) => {
    const data = getCompanyShareholding(req.params.symbol);
    res.json(data);
  });

  app.get("/api/company/:symbol/risks", (req, res) => {
    const data = getCompanyRisks(req.params.symbol);
    res.json(data);
  });

  app.get("/api/company/:symbol/innovation", (req, res) => {
    const data = getCompanyInnovation(req.params.symbol);
    res.json(data);
  });

  app.get("/api/company/:symbol/dividends", (req, res) => {
    const data = getCompanyDividends(req.params.symbol);
    res.json(data);
  });

  app.get("/api/company/:symbol/events", (req, res) => {
    const data = getCompanyEvents(req.params.symbol);
    res.json(data);
  });

  app.get("/api/company/:symbol/technical", (req, res) => {
    const data = getCompanyTechnical(req.params.symbol);
    res.json(data);
  });

  app.get("/api/company/:symbol/intelligence-packet", (req, res) => {
    const packet = generateCompanyIntelligencePacket(req.params.symbol);
    res.json(packet);
  });

  // Tax calculation endpoint
  app.post("/api/tax/calculate", (req, res) => {
    const validationResult = taxCalculationInputSchema.safeParse(req.body);
    if (!validationResult.success) {
      return res.status(400).json({ error: "Invalid input" });
    }
    // Mock tax calculation
    const result: TaxCalculationResult = {
      totalIncome: 0,
      taxableIncome: 0,
      taxAmount: 0,
      breakup: {},
    };
    res.json(result);
  });

  const server = createServer(app);
  return server;
}
