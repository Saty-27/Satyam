import { useState, useEffect, useCallback } from "react";
import { GameEngine, type GameState } from "./GameEngine";

export function useGameLogic() {
  const [engine, setEngine] = useState<GameEngine | null>(null);
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    const newEngine = new GameEngine();
    setEngine(newEngine);
    setGameState(newEngine.getState());
  }, []);

  useEffect(() => {
    if (!engine || !gameStarted) return;

    const gameLoop = setInterval(() => {
      engine.update(0.016);
      setGameState(engine.getState());

      if (engine.isGameOver()) {
        setGameStarted(false);
      }
    }, 16);

    return () => clearInterval(gameLoop);
  }, [engine, gameStarted]);

  const startGame = useCallback(() => {
    const newEngine = new GameEngine();
    setEngine(newEngine);
    setGameState(newEngine.getState());
    setGameStarted(true);
  }, []);

  const handleTileClick = useCallback(
    (tileId: string) => {
      if (!engine || !gameStarted) return;
      engine.clickTile(tileId);
      setGameState(engine.getState());
    },
    [engine, gameStarted]
  );

  return {
    gameState,
    gameStarted,
    startGame,
    handleTileClick
  };
}
