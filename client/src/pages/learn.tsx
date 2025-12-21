import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GameAsset {
  value: number;
  color: string;
  shape: string;
  name: string;
}

interface GameObject {
  x: number;
  y: number;
  value: number;
  color: string;
  shape: string;
  rotation?: number;
  scale?: number;
}

export default function LearnPage() {
  const [, setLocation] = useLocation();
  const [gameActive, setGameActive] = useState(false);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameStateRef = useRef({
    playerX: 0,
    playerY: 0,
    objects: [] as GameObject[],
    score: 0,
    lives: 3,
    level: 1,
  });

  useEffect(() => {
    if (!gameActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = Math.max(window.innerHeight * 0.85, 400);

    const gameState = gameStateRef.current;
    gameState.playerX = canvas.width / 2;
    gameState.playerY = canvas.height - 120;
    gameState.score = 0;
    gameState.lives = 3;
    gameState.level = 1;
    gameState.objects = [];

    const keys: { [key: string]: boolean } = {};
    const keyDown = (e: KeyboardEvent) => (keys[e.key.toLowerCase()] = true);
    const keyUp = (e: KeyboardEvent) => (keys[e.key.toLowerCase()] = false);
    window.addEventListener("keydown", keyDown);
    window.addEventListener("keyup", keyUp);

    let frameCount = 0;
    let animationId: number;

    const assets: GameAsset[] = [
      { value: 20, color: "#FFD700", shape: "circle", name: "Gold" },
      { value: 30, color: "#00D4FF", shape: "diamond", name: "Diamond" },
      { value: 50, color: "#00FF00", shape: "star", name: "Stock" },
      { value: 70, color: "#FF6B35", shape: "square", name: "House" },
      { value: 200, color: "#FF00FF", shape: "heart", name: "IP" },
    ];

    const liabilities: GameAsset[] = [
      { value: -1, color: "#FF0000", shape: "square", name: "Debt" },
      { value: -100, color: "#9932CC", shape: "triangle", name: "Impulse" },
    ];

    // Draw shape functions
    const drawCircle = (x: number, y: number, size: number, color: string, glow: boolean = false) => {
      if (glow) {
        ctx.shadowColor = color + "cc";
        ctx.shadowBlur = 20;
      }
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, size / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const drawDiamond = (x: number, y: number, size: number, color: string, rotation: number, glow: boolean = false) => {
      if (glow) {
        ctx.shadowColor = color + "cc";
        ctx.shadowBlur = 20;
      }
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -size / 2);
      ctx.lineTo(size / 2, 0);
      ctx.lineTo(0, size / 2);
      ctx.lineTo(-size / 2, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.shadowBlur = 0;
    };

    const drawStar = (x: number, y: number, size: number, color: string, rotation: number, glow: boolean = false) => {
      if (glow) {
        ctx.shadowColor = color + "cc";
        ctx.shadowBlur = 20;
      }
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
        const rx = Math.cos(angle) * (size / 2);
        const ry = Math.sin(angle) * (size / 2);
        if (i === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.shadowBlur = 0;
    };

    const drawSquare = (x: number, y: number, size: number, color: string, rotation: number, glow: boolean = false) => {
      if (glow) {
        ctx.shadowColor = color + "cc";
        ctx.shadowBlur = 20;
      }
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      ctx.fillRect(-size / 2, -size / 2, size, size);
      ctx.restore();
      ctx.shadowBlur = 0;
    };

    const drawTriangle = (x: number, y: number, size: number, color: string, rotation: number, glow: boolean = false) => {
      if (glow) {
        ctx.shadowColor = color + "cc";
        ctx.shadowBlur = 20;
      }
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -size / 2);
      ctx.lineTo(size / 2, size / 2);
      ctx.lineTo(-size / 2, size / 2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.shadowBlur = 0;
    };

    const drawHeart = (x: number, y: number, size: number, color: string, rotation: number, glow: boolean = false) => {
      if (glow) {
        ctx.shadowColor = color + "cc";
        ctx.shadowBlur = 20;
      }
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      ctx.beginPath();
      const s = size / 2;
      ctx.moveTo(0, s * 0.4);
      ctx.bezierCurveTo(-s * 0.5, -s * 0.3, -s * 0.8, -s * 0.1, -s * 0.4, s * 0.3);
      ctx.bezierCurveTo(0, s * 0.8, s * 0.4, s * 0.3, s * 0.4, s * 0.3);
      ctx.bezierCurveTo(s * 0.8, -s * 0.1, s * 0.5, -s * 0.3, 0, s * 0.4);
      ctx.fill();
      ctx.restore();
      ctx.shadowBlur = 0;
    };

    const drawShape = (shape: string, x: number, y: number, size: number, color: string, rotation: number = 0) => {
      switch (shape) {
        case "circle":
          drawCircle(x, y, size, color, true);
          break;
        case "diamond":
          drawDiamond(x, y, size, color, rotation, true);
          break;
        case "star":
          drawStar(x, y, size, color, rotation, true);
          break;
        case "square":
          drawSquare(x, y, size, color, rotation, true);
          break;
        case "triangle":
          drawTriangle(x, y, size, color, rotation, true);
          break;
        case "heart":
          drawHeart(x, y, size, color, rotation, true);
          break;
      }
    };

    const drawPlayer = (x: number, y: number, size: number) => {
      ctx.shadowColor = "rgba(255, 107, 53, 0.8)";
      ctx.shadowBlur = 25;
      ctx.fillStyle = "#FF6B35";
      ctx.beginPath();
      ctx.moveTo(x, y - size / 2);
      ctx.lineTo(x + size / 2, y + size / 2);
      ctx.lineTo(x, y + size / 3);
      ctx.lineTo(x - size / 2, y + size / 2);
      ctx.closePath();
      ctx.fill();
      
      // Flame effect
      ctx.fillStyle = "#FFD700";
      ctx.beginPath();
      ctx.ellipse(x, y + size / 2.5, size / 4, size / 3, 0, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.shadowBlur = 0;
    };

    const gameLoop = () => {
      if (!gameActive || gameState.lives <= 0) {
        setGameActive(false);
        setScore(gameState.score);
        setLives(gameState.lives);
        setLevel(gameState.level);
        window.removeEventListener("keydown", keyDown);
        window.removeEventListener("keyup", keyUp);
        return;
      }

      // Background with gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, "rgba(25, 25, 112, 0.4)");
      gradient.addColorStop(0.5, "rgba(14, 2, 26, 0.8)");
      gradient.addColorStop(1, "rgba(0, 20, 40, 0.6)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw animated stars
      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      for (let i = 0; i < 8; i++) {
        const x = ((frameCount * 1.5 + i * 100) % (canvas.width + 50)) - 25;
        const y = ((i * 70 + frameCount * 0.5) % (canvas.height + 50)) - 25;
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Stats with better styling
      ctx.fillStyle = "#00D4FF";
      ctx.font = "bold 20px Poppins, Arial";
      ctx.textAlign = "left";
      ctx.fillText(`Score: ₹${gameState.score * 100}`, 25, 35);
      ctx.fillText(`Lives: ${gameState.lives} ❤️`, 25, 65);
      ctx.fillText(`Level: ${gameState.level}`, 25, 95);

      // Player movement
      if (keys["arrowleft"] || keys["a"]) gameState.playerX -= 18;
      if (keys["arrowright"] || keys["d"]) gameState.playerX += 18;
      gameState.playerX = Math.max(60, Math.min(canvas.width - 60, gameState.playerX));

      // Draw player
      drawPlayer(gameState.playerX, gameState.playerY, 70);

      // Spawn objects
      frameCount++;
      const spawnRate = Math.max(30 - gameState.level * 3, 12);

      if (frameCount % spawnRate === 0) {
        const isAsset = Math.random() > 0.3;
        const asset = isAsset
          ? assets[Math.floor(Math.random() * assets.length)]
          : liabilities[Math.floor(Math.random() * liabilities.length)];

        gameState.objects.push({
          x: Math.random() * (canvas.width - 80) + 40,
          y: -60,
          value: asset.value,
          color: asset.color,
          shape: asset.shape,
          rotation: 0,
          scale: 1,
        });
      }

      // Update and draw objects
      for (let i = gameState.objects.length - 1; i >= 0; i--) {
        const obj = gameState.objects[i];
        obj.y += 4 + gameState.level * 0.8;
        obj.rotation = (obj.rotation || 0) + 0.12;
        obj.scale = 1 + Math.sin(frameCount / 15 + i) * 0.12;

        drawShape(obj.shape, obj.x, obj.y, 45 * (obj.scale || 1), obj.color, obj.rotation);

        // Collision detection
        const dx = obj.x - gameState.playerX;
        const dy = obj.y - gameState.playerY;
        if (Math.sqrt(dx * dx + dy * dy) < 80) {
          gameState.score += Math.max(obj.value, 0);
          if (obj.value < 0) gameState.lives = Math.max(0, gameState.lives + obj.value);
          gameState.level = Math.floor(gameState.score / 200) + 1;
          gameState.objects.splice(i, 1);
          setScore(gameState.score);
          setLives(gameState.lives);
          setLevel(gameState.level);
        } else if (obj.y > canvas.height) {
          gameState.objects.splice(i, 1);
        }
      }

      animationId = requestAnimationFrame(gameLoop);
    };

    gameLoop();

    return () => {
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
      cancelAnimationFrame(animationId);
    };
  }, [gameActive]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 text-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-black/40 backdrop-blur-md border-b border-cyan-400/20 p-3 md:p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap md:flex-nowrap gap-2">
          <div className="flex items-center gap-2 md:gap-4">
            <button onClick={() => setLocation("/")} className="p-2 hover:bg-cyan-500/20 rounded-lg">
              <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <h1 className="text-lg md:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              WEALTH ASCENSION™️
            </h1>
          </div>
          {gameActive && (
            <div className="flex gap-3 md:gap-8 text-xs md:text-lg font-bold order-last md:order-none">
              <span className="text-emerald-400">₹{(gameStateRef.current.score * 100).toLocaleString()}</span>
              <span className="text-red-400">Lives: {gameStateRef.current.lives}</span>
              <span className="text-cyan-400">Lvl: {gameStateRef.current.level}</span>
            </div>
          )}
        </div>
      </div>

      {gameActive ? (
        <div className="w-full overflow-hidden" style={{ height: "calc(100vh - 80px)" }}>
          <canvas
            ref={canvasRef}
            className="w-full h-full block bg-gradient-to-b from-purple-900 to-black"
          />
        </div>
      ) : (
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-12 space-y-8 md:space-y-12">
          {/* Hero */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-6 md:py-12">
            <h1 className="text-4xl md:text-6xl font-black mb-3 md:mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              WEALTH ASCENSION™️
            </h1>
            <p className="text-lg md:text-2xl text-cyan-300 mb-3 md:mb-4">Rise Above The Financial Chaos</p>
            <p className="text-gray-400 text-sm md:text-lg mb-6 md:mb-8">
              Master financial literacy through addictive gameplay. Catch assets, avoid liabilities, build wealth!
            </p>
            <Button
              onClick={() => setGameActive(true)}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold py-4 md:py-6 px-8 md:px-12 text-base md:text-xl"
            >
              🚀 START YOUR WEALTH ASCENSION
            </Button>
          </motion.div>

          {/* Sections */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-cyan-400/20 rounded-2xl p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold text-cyan-400 mb-3 md:mb-4">🎮 Game Philosophy</h2>
            <p className="text-sm md:text-base text-gray-300">
              Money controls life, yet most never learn to manage it. Wealth Ascension teaches financial decision-making through real-time gameplay. Every move symbolizes a financial choice. Assets build wealth. Liabilities destroy it. Master the balance and ascend.
            </p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-cyan-400/20 rounded-2xl p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold text-cyan-400 mb-4 md:mb-6">🎯 Asset Values</h2>
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <h3 className="text-cyan-400 font-bold mb-2 md:mb-3 text-sm md:text-base">Wealth Builders</h3>
                <ul className="space-y-1 md:space-y-2 text-gray-300 text-xs md:text-sm">
                  <li>🟡 Gold Coin: +20 pts</li>
                  <li>🔷 Diamond: +30 pts</li>
                  <li>⭐ Stock Chart: +50 pts</li>
                  <li>⬜ Real Estate: +70 pts</li>
                  <li>💜 IP Patent: +200 pts</li>
                </ul>
              </div>
              <div>
                <h3 className="text-red-400 font-bold mb-2 md:mb-3 text-sm md:text-base">Wealth Destroyers</h3>
                <ul className="space-y-1 md:space-y-2 text-gray-300 text-xs md:text-sm">
                  <li>🔴 Credit Card Debt: -1 Life</li>
                  <li>🟣 Impulse Shopping: -100 pts</li>
                </ul>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-cyan-400/20 rounded-2xl p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold text-cyan-400 mb-3 md:mb-4">⚡ Difficulty Scaling</h2>
            <ul className="space-y-1 md:space-y-2 text-gray-300 text-xs md:text-sm mb-3 md:mb-4">
              <li>Level 1: Score 0-200 (Slow spawn, easy)</li>
              <li>Level 2: Score 200-600 (Medium speed)</li>
              <li>Level 3: Score 600-1500 (Fast spawn)</li>
              <li>Level 4+: Score 1500+ (Expert mode)</li>
            </ul>
            <p className="text-gray-400 text-xs md:text-sm">Objects fall faster & spawn frequently as difficulty increases!</p>
          </motion.div>

          <div className="text-center py-6 md:py-8">
            <Button
              onClick={() => setGameActive(true)}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-4 md:py-6 px-8 md:px-12 text-base md:text-xl"
            >
              🎮 PLAY NOW
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
