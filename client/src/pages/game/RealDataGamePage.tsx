import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { GameGrid } from "./GameGrid";
import { NeonHUD } from "./NeonHUD";
import { ScoreSummaryModal } from "./ScoreSummaryModal";
import { calculateGameEmotionalProfile, generateAICoachingTips, type EmotionalGameData } from "@/lib/gameEmotions";
import { tileExplanations, type TileType, type GameGrid as GameGridType } from "@/lib/gameRules";

interface GameSession {
  symbol: string;
  gameGrid: GameGridType;
  startTime: number;
  clicks: { tileId: string; type: TileType; correct: boolean; timestamp: number }[];
}

const GAME_DURATION = 35;

export default function RealDataGamePage() {
  const [, setLocation] = useLocation();
  const [gameGrid, setGameGrid] = useState<GameGridType | null>(null);
  const [gameActive, setGameActive] = useState(false);
  const [timer, setTimer] = useState(GAME_DURATION);
  const [score, setScore] = useState(0);
  const [totalMoves, setTotalMoves] = useState(0);
  const [session, setSession] = useState<GameSession | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedSymbol, setSelectedSymbol] = useState("RELIANCE");
  const [gameData, setGameData] = useState<EmotionalGameData | null>(null);
  const [coachingOverlay, setCoachingOverlay] = useState<{
    message: string;
    isCorrect: boolean;
  } | null>(null);

  // Fetch game grid from server
  const startGame = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/game/grid?symbol=${selectedSymbol}`);
      const grid = await response.json();
      
      setGameGrid(grid);
      setSession({
        symbol: selectedSymbol,
        gameGrid: grid,
        startTime: Date.now(),
        clicks: []
      });
      setGameActive(true);
      setTimer(GAME_DURATION);
      setScore(0);
      setTotalMoves(0);
    } catch (error) {
      console.error("Failed to fetch game grid:", error);
    } finally {
      setLoading(false);
    }
  };

  // Game timer
  useEffect(() => {
    if (!gameActive) return;

    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 0.1) {
          setGameActive(false);
          return 0;
        }
        return prev - 0.1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [gameActive]);

  // End game logic
  useEffect(() => {
    if (gameActive || !session || session.clicks.length === 0) return;

    const gameEnded = async () => {
      // Calculate emotion profile from clicks
      const emotionalProfile = {
        reactionTimes: session.clicks.map((_, i) => i * 200),
        panicClicks: session.clicks.filter(c => c.type === "panic").length,
        fomoChoices: session.clicks.filter(c => c.type === "fomo").length,
        greedChoices: session.clicks.filter(c => c.type === "greed").length,
        freezeMoments: 0,
        stabilityMoves: session.clicks.filter(c => c.type === "stable").length,
        totalMoves: session.clicks.length,
        score: score
      };

      setGameData(emotionalProfile);
      setShowSummary(true);

      // Save to backend
      try {
        await fetch("/api/game-emotion/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(emotionalProfile)
        });
      } catch (error) {
        console.error("Failed to save game:", error);
      }
    };

    gameEnded();
  }, [gameActive, session, score]);

  const handleTileClick = (tileId: string) => {
    if (!gameActive || !gameGrid || !session) return;

    const tile = gameGrid.tiles.find(t => t.id === tileId);
    if (!tile) return;

    // Determine if this is correct choice based on instruction
    let isCorrect = false;
    if (gameGrid.instruction.includes("Avoid red tiles") && tile.type !== "panic") isCorrect = true;
    else if (gameGrid.instruction.includes("Yellow tiles are traps") && tile.type !== "fomo") isCorrect = true;
    else if (gameGrid.instruction.includes("Purple shortcuts") && tile.type !== "greed") isCorrect = true;
    else if (gameGrid.instruction.includes("Blue tiles are opportunities") && tile.type === "fear") isCorrect = true;
    else if (gameGrid.instruction.includes("Green tiles are your friends") && tile.type === "stable") isCorrect = true;

    // Score calculation
    const basePoints = isCorrect ? 10 : -15;
    const newScore = Math.max(0, score + basePoints);
    
    setScore(newScore);
    setTotalMoves(totalMoves + 1);

    // Record click
    const updatedSession = {
      ...session,
      clicks: [...session.clicks, { tileId, type: tile.type, correct: isCorrect, timestamp: Date.now() }]
    };
    setSession(updatedSession);

    // Show immediate feedback
    setCoachingOverlay({
      message: isCorrect 
        ? `✅ Good! ${tileExplanations[tile.type]}`
        : `⚠️ Risky! ${tileExplanations[tile.type]}`,
      isCorrect
    });

    setTimeout(() => setCoachingOverlay(null), 2000);
  };

  if (!gameGrid && !gameActive) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 overflow-hidden">
        <div className="absolute inset-0">
          <motion.div
            animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 opacity-30"
            style={{
              background: "radial-gradient(ellipse at top left, rgba(108,99,255,0.2) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(0,245,160,0.1) 0%, transparent 50%)",
              backgroundSize: "200% 200%",
            }}
          />
        </div>

        <div className="relative px-4 py-8 sm:py-12 max-w-2xl mx-auto min-h-screen flex flex-col items-center justify-center">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text mb-2">
              🧬 Emotional Market Labyrinth
            </h1>
            <p className="text-white/70">Live market data × emotional psychology</p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center mb-8 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/30 rounded-2xl p-8 backdrop-blur-sm max-w-md"
          >
            <p className="text-white/80 mb-6">
              Real market conditions drive every tile. React quickly, choose wisely, and improve your emotional discipline.
            </p>

            <div className="mb-6">
              <p className="text-white/60 text-sm mb-3">Select Stock</p>
              <div className="flex gap-2 justify-center flex-wrap">
                {["RELIANCE", "INFY", "TCS"].map(symbol => (
                  <button
                    key={symbol}
                    onClick={() => setSelectedSymbol(symbol)}
                    className={`px-4 py-2 rounded-lg transition-all ${
                      selectedSymbol === symbol
                        ? "bg-indigo-500 text-white"
                        : "bg-slate-700 text-white/70 hover:bg-slate-600"
                    }`}
                  >
                    {symbol}
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={startGame}
              disabled={loading}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold px-8 py-3 rounded-lg text-lg w-full"
            >
              {loading ? "Loading..." : "🚀 Start Game"}
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (!gameGrid) {
    return <div className="min-h-screen bg-gradient-to-br from-slate-950 to-slate-950 flex items-center justify-center text-white">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950 overflow-hidden">
      <div className="absolute inset-0">
        <motion.div
          animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 opacity-30"
          style={{
            background: "radial-gradient(ellipse at top left, rgba(108,99,255,0.2) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(0,245,160,0.1) 0%, transparent 50%)",
            backgroundSize: "200% 200%",
          }}
        />
      </div>

      <div className="relative px-4 py-8 sm:py-12 max-w-3xl mx-auto">
        {gameActive && (
          <>
            <div className="mb-8 text-center">
              <p className="text-cyan-400 font-semibold text-lg mb-2">📊 {gameGrid.metadata.symbol}</p>
              <p className="text-white/70">
                Price: ₹{gameGrid.metadata.price} | {gameGrid.metadata.sentiment} | {gameGrid.metadata.pctChange > 0 ? "📈" : "📉"} {gameGrid.metadata.pctChange.toFixed(2)}%
              </p>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-purple-300 font-bold text-lg">{gameGrid.instruction}</p>
                <span className={`text-2xl font-bold ${timer < 5 ? "text-red-400 animate-pulse" : "text-cyan-400"}`}>
                  ⏱️ {timer.toFixed(1)}s
                </span>
              </div>
            </div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border-2 border-purple-500/30 rounded-2xl p-6 sm:p-8 backdrop-blur-sm mb-8"
              style={{ boxShadow: "0 0 40px rgba(139, 92, 246, 0.3)" }}
            >
              <GameGrid
                tiles={gameGrid.tiles.map((tile, idx) => ({
                  id: tile.id,
                  emotion: tile.type as any,
                  x: idx % 4,
                  y: Math.floor(idx / 4),
                  isActive: false
                }))}
                onTileClick={handleTileClick}
                gameActive={gameActive}
              />
            </motion.div>

            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-slate-800/50 rounded-lg p-3">
                <p className="text-white/60 text-xs">Score</p>
                <p className="text-2xl font-bold text-cyan-400">{score}</p>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <p className="text-white/60 text-xs">Moves</p>
                <p className="text-2xl font-bold text-purple-400">{totalMoves}</p>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3">
                <p className="text-white/60 text-xs">Accuracy</p>
                <p className="text-2xl font-bold text-green-400">
                  {totalMoves > 0 ? Math.round((session?.clicks.filter(c => c.correct).length || 0) / totalMoves * 100) : 0}%
                </p>
              </div>
            </div>
          </>
        )}

        {!gameActive && !showSummary && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center space-y-4 mt-20">
            <Button
              onClick={startGame}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold px-6 py-3 rounded-lg mx-auto block"
            >
              Play Again
            </Button>
            <Button
              onClick={() => setLocation("/")}
              variant="ghost"
              className="text-white/60 hover:text-white block mx-auto"
            >
              Back to Home
            </Button>
          </motion.div>
        )}
      </div>

      {coachingOverlay && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className={`fixed bottom-8 left-8 right-8 p-4 rounded-lg backdrop-blur-sm max-w-sm mx-auto ${
            coachingOverlay.isCorrect
              ? "bg-green-500/20 border border-green-500/50"
              : "bg-red-500/20 border border-red-500/50"
          }`}
        >
          <p className="text-white text-sm">{coachingOverlay.message}</p>
        </motion.div>
      )}

      {showSummary && gameData && (
        <ScoreSummaryModal
          gameData={gameData}
          onPlayAgain={() => {
            setGameData(null);
            setShowSummary(false);
            startGame();
          }}
          onClose={() => {
            setGameData(null);
            setShowSummary(false);
            setGameGrid(null);
          }}
          coachingTips={generateAICoachingTips(calculateGameEmotionalProfile(gameData))}
          personalityType={calculateGameEmotionalProfile(gameData).personalityType}
        />
      )}
    </div>
  );
}
