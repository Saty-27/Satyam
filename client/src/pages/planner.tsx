import React, { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Brain, Send, BookOpen, Lightbulb, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { MainNavBar } from "@/components/MainNavBar";
import { useQuery } from "@tanstack/react-query";
import { getCompanyData, getAllCompanies } from "@/data/companiesData";
import { CompanyCard } from "@/components/CompanyCard";
import { faqData, matchFAQ, type FAQItem } from "@/data/faqData";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  companyData?: any;
  companyKey?: string;
  faqData?: FAQItem;
  analystReportLink?: string;
}

interface CompanyData {
  name: string;
  symbol: string;
  sector: string;
  price: number;
  pctChange: number;
  marketCap: string;
  fundamentals?: {
    pe?: number;
    pb?: number;
    roe?: number;
    debt?: number;
  };
}

export default function Planner() {
  const [, setLocation] = useLocation();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Welcome to A.I.R Brain! I'm your investment analysis assistant. I can help you analyze companies, understand market trends, and make informed investment decisions. What would you like to explore?",
      timestamp: new Date().toLocaleTimeString(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const recentQueries = ["Analyze HCLTECH", "Analyze TCS", "Market performance", "Portfolio scan"];
  const previousAnalysis = ["HCLTECH - Accumulate", "TCS - Strong Buy", "INFY - Neutral", "WIPRO - Hold"];
  const emotionalWarnings = ["Avoid FOMO trading", "Check greed index", "Stay neutral"];

  const quickActions = [
    { label: "Analyze HCLTECH", query: "Analyze HCLTECH" },
    { label: "Analyze TCS", query: "Analyze TCS" },
    { label: "Market Scan", query: "Scan current market" },
    { label: "Portfolio Check", query: "Check portfolio health" },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const { data: companiesData } = useQuery({
    queryKey: ["/api/companies"],
    enabled: false,
  });

  const handleAnalyzeCompany = async (query: string) => {
    const userMessage: Message = {
      role: "user",
      content: query,
      timestamp: new Date().toLocaleTimeString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsThinking(true);
    setSidebarOpen(false);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      let companyData: CompanyData | undefined;
      let responseContent = "";

      let company = getCompanyData(query);
      
      if (!company) {
        const allCompanies = getAllCompanies();
        const searchTerm = query.toLowerCase().trim();
        const searchWords = searchTerm.split(/\s+/);
        
        company = allCompanies.find((c) => {
          const companyName = c.name.toLowerCase();
          const companySymbol = c.symbol.toLowerCase();
          const companySector = c.sector.toLowerCase();
          
          return searchWords.some(word => 
            companyName.includes(word) || 
            companySymbol.includes(word) || 
            companySector.includes(word)
          );
        });
      }
      
      if (company && company.price && company.price > 0) {
        companyData = company;
        if (company.symbol === "HCLTECH") {
          responseContent = `I found ${company.name} (${company.symbol}) - our third-largest IT services company! Here's a comprehensive analysis card with key metrics. For our detailed equity research report with graphs, financial metrics, SWOT analysis, and investment recommendations, click "View Full Analyst Report" below.`;
        } else {
          responseContent = `I found ${company.name} (${company.symbol}). Here's a complete analysis card with all details. Click "View Full Analysis" to see more.`;
        }
      } else if (company) {
        companyData = company;
        if (company.symbol === "HCLTECH") {
          responseContent = `I found ${company.name} (${company.symbol}) - our third-largest IT services company! Here's a comprehensive analysis card with key metrics. For our detailed equity research report with graphs, financial metrics, SWOT analysis, and investment recommendations, click "View Full Analyst Report" below.`;
        } else {
          responseContent = `I found ${company.name} (${company.symbol}). Here's a complete analysis card with all details. Click "View Full Analysis" to see more.`;
        }
      } else {
        responseContent = "I couldn't find that company. Try searching by company name, symbol (like TCS, INFY, HCLTECH), or sector. I have 300+ NSE-listed companies in my database!";
      }

      const assistantMessage: Message = {
        role: "assistant",
        content: responseContent,
        timestamp: new Date().toLocaleTimeString(),
        companyData: companyData,
        companyKey: companyData?.symbol.toLowerCase(),
        analystReportLink: companyData?.symbol === "HCLTECH" ? "/hcltech-analyst-report" : undefined,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } finally {
      setIsThinking(false);
    }
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;
    
    const userInput = inputValue;
    setInputValue("");
    
    const userMessage: Message = {
      role: "user",
      content: userInput,
      timestamp: new Date().toLocaleTimeString(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsThinking(true);
    setSidebarOpen(false);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      const matchedFAQ = matchFAQ(userInput);
      
      if (matchedFAQ) {
        const faqMessage: Message = {
          role: "assistant",
          content: matchedFAQ.answer,
          timestamp: new Date().toLocaleTimeString(),
          faqData: matchedFAQ,
        };
        setMessages((prev) => [...prev, faqMessage]);
      } else {
        await new Promise((resolve) => setTimeout(resolve, 700));
        handleAnalyzeCompany(userInput);
      }
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0E021A] via-[#1A093E] to-[#120829] flex flex-col" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <MainNavBar />

      {/* Sidebar + Main Content */}
      <div className="flex flex-1 pt-16 md:pt-20 relative">
        {/* Mobile Sidebar Toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="md:hidden fixed left-4 top-20 z-40 p-2 hover:bg-cyan-500/20 rounded-lg"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Sidebar */}
        <motion.div
          initial={false}
          animate={{ x: sidebarOpen ? 0 : -288 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed md:static md:translate-x-0 left-0 top-16 md:top-0 w-48 md:w-64 lg:w-72 h-screen md:h-auto border-r border-purple-500/20 bg-white/5 p-4 md:p-6 overflow-y-auto z-30"
        >
          <div className="flex items-center gap-2 mb-6">
            <span className="text-lg">💡</span>
            <h2 className="font-bold text-sm">Brain History</h2>
          </div>

          <div className="mb-6 md:mb-8">
            <p className="text-xs font-semibold text-gray-400 uppercase mb-3">Recent Queries</p>
            <ul className="space-y-2">
              {recentQueries.map((query, i) => (
                <li
                  key={i}
                  onClick={() => {
                    handleAnalyzeCompany(query);
                    setSidebarOpen(false);
                  }}
                  className="text-xs text-gray-300 hover:text-cyan-400 cursor-pointer pl-3 relative transition"
                >
                  <span className="absolute left-0">•</span>
                  {query}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6 md:mb-8">
            <p className="text-xs font-semibold text-gray-400 uppercase mb-3">Previous Analysis</p>
            <ul className="space-y-2">
              {previousAnalysis.map((item, i) => (
                <li key={i} className="text-xs text-gray-300 pl-3 relative">
                  <span className="absolute left-0">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6 md:mb-8">
            <p className="text-xs font-semibold text-gray-400 uppercase mb-3">Emotional Warnings</p>
            <ul className="space-y-2">
              {emotionalWarnings.map((warning, i) => (
                <li key={i} className="text-xs text-orange-300 pl-3 relative">
                  <span className="absolute left-0">•</span>
                  {warning}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-3 rounded-lg bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-400/30">
            <div className="flex gap-2 mb-2">
              <span className="text-lg md:text-xl">💡</span>
              <p className="text-xs font-semibold text-yellow-300">Pro Tip</p>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">Ask me anything about investments, stocks, or market analysis.</p>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col w-full">
          {/* Header */}
          <header className="border-b border-purple-500/20 bg-gradient-to-r from-purple-900/20 to-blue-900/20 backdrop-blur-sm sticky top-0 z-40 h-14 md:h-16 flex items-center">
            <div className="px-3 md:px-6 w-full flex items-center justify-between gap-2 md:gap-3">
              <div className="flex items-center gap-2 flex-shrink-0 md:ml-0 ml-10">
                <Brain className="w-4 h-4 md:w-5 md:h-5 text-cyan-400" />
                <span className="font-bold text-xs md:text-base">A.I.R Brain</span>
              </div>
              <div className="flex items-center gap-1 md:gap-3 flex-wrap md:flex-nowrap">
                <Button
                  onClick={() => setLocation("/broker")}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-2 md:px-4 py-1 md:py-2 rounded-full whitespace-nowrap"
                >
                  <span className="hidden sm:inline">🔗 Connect Broker</span>
                  <span className="sm:hidden">Broker</span>
                </Button>
                <Button
                  onClick={() => handleAnalyzeCompany("Analyze TCS")}
                  className="bg-purple-600 hover:bg-purple-700 text-white text-xs px-2 md:px-4 py-1 md:py-2 rounded-full whitespace-nowrap"
                >
                  <span className="hidden sm:inline">Analyze TCS</span>
                  <span className="sm:hidden">TCS</span>
                </Button>
                <div className="text-xs text-gray-400 hidden md:block">{new Date().toLocaleTimeString()}</div>
              </div>
            </div>
          </header>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-3 md:p-6">
            <div className="max-w-5xl space-y-3 md:space-y-6">
              {messages.map((msg, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <div className={`flex gap-2 md:gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                    <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm md:text-base ${msg.role === "user" ? "bg-purple-600" : "bg-gradient-to-br from-cyan-500 to-purple-500"}`}>
                      {msg.role === "user" ? "👤" : "🤖"}
                    </div>
                    <div className={msg.role === "user" ? "text-right max-w-xs md:max-w-2xl" : "w-full max-w-3xl md:max-w-4xl"}>
                      <div
                        className={`rounded-lg p-3 md:p-4 inline-block text-xs md:text-sm ${
                          msg.role === "user"
                            ? "bg-purple-600 text-white"
                            : "bg-white/5 border border-cyan-400/30 text-gray-200 w-full"
                        }`}
                      >
                        <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                        <p className="text-xs mt-2 opacity-60">{msg.timestamp}</p>
                      </div>

                      {msg.companyData && msg.role === "assistant" && (
                        <div className="mt-3 md:mt-4 w-full max-w-lg space-y-2 md:space-y-3">
                          <CompanyCard company={msg.companyData} />
                          {msg.analystReportLink && (
                            <Button
                              onClick={() => setLocation(msg.analystReportLink)}
                              className="w-full bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white font-semibold text-xs md:text-sm py-2"
                            >
                              📊 View Full Analyst Report
                            </Button>
                          )}
                        </div>
                      )}

                      {msg.faqData && msg.role === "assistant" && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="mt-3 md:mt-4 w-full max-w-2xl"
                        >
                          <div className="bg-gradient-to-br from-emerald-500/10 via-cyan-500/10 to-blue-500/10 border border-emerald-400/30 rounded-xl p-3 md:p-5 backdrop-blur-xl">
                            <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
                              <div className="bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-lg p-2 flex-shrink-0">
                                <Lightbulb className="w-4 h-4 md:w-5 md:h-5 text-white" />
                              </div>
                              <div className="flex-1">
                                <p className="text-xs font-semibold text-emerald-300 uppercase tracking-wide">Expert Answer</p>
                                <p className="text-xs md:text-sm font-bold text-cyan-300 mt-1">{msg.faqData.question}</p>
                              </div>
                            </div>

                            <div className="mb-3 md:mb-4 inline-block">
                              <span className="bg-purple-500/20 border border-purple-400/30 text-purple-300 text-xs font-semibold px-2 md:px-3 py-1 rounded-full flex items-center gap-2">
                                <BookOpen className="w-3 h-3" />
                                {msg.faqData.category}
                              </span>
                            </div>

                            <div className="bg-white/5 rounded-lg p-3 md:p-4 border border-white/10 mb-3 md:mb-4">
                              <p className="text-xs md:text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">
                                {msg.faqData.answer}
                              </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                              {msg.faqData.keywords.slice(0, 5).map((keyword, idx) => (
                                <span
                                  key={idx}
                                  className="bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-xs px-2 py-1 rounded"
                                >
                                  #{keyword}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              {isThinking && (
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="flex gap-2 md:gap-3"
                >
                  <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-sm md:text-base">🤖</div>
                  <div className="bg-white/5 border border-cyan-400/30 rounded-lg p-3 md:p-4">
                    <p className="text-gray-400 text-xs md:text-sm">Analyzing...</p>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-purple-500/20 bg-gradient-to-r from-purple-900/20 to-blue-900/20 backdrop-blur-sm p-3 md:p-6">
            <div className="max-w-5xl space-y-3 md:space-y-4">
              {messages.length === 1 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                  {quickActions.map((action, idx) => (
                    <Button
                      key={idx}
                      onClick={() => {
                        handleAnalyzeCompany(action.query);
                        setSidebarOpen(false);
                      }}
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-xs py-2 whitespace-wrap"
                    >
                      {action.label}
                    </Button>
                  ))}
                </div>
              )}

              <div className="flex gap-2 md:gap-3">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Analyze a company..."
                  disabled={isThinking}
                  className="bg-white/5 border-cyan-400/30 text-white placeholder-gray-500 focus:border-cyan-400 text-xs md:text-base"
                />
                <Button
                  onClick={handleSend}
                  disabled={isThinking || !inputValue.trim()}
                  className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-3 md:px-6"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
