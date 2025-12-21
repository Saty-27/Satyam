import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { MessageCircle, X } from "lucide-react";

export default function DraggableAIBot() {
  const [, setLocation] = useLocation();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      setPosition({ x: window.innerWidth - 100, y: window.innerHeight - 150 });
    }
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragOffset({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      setPosition({ x: e.clientX - dragOffset.x, y: e.clientY - dragOffset.y });
    };
    const handleMouseUp = () => setIsDragging(false);
    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, dragOffset]);

  if (!mounted) return null;

  return (
    <motion.div
      style={{ position: "fixed", left: position.x, top: position.y, zIndex: 50, cursor: isDragging ? "grabbing" : "grab" }}
      onMouseDown={handleMouseDown}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 1 }}
      className="flex flex-col items-end gap-2"
    >
      {isChatOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="bg-gradient-to-br from-purple-600/95 to-cyan-600/95 backdrop-blur-xl rounded-2xl px-4 py-3 border-2 border-white/30 shadow-2xl w-56 sm:w-64 mb-2"
        >
          <div className="flex justify-between items-center mb-2">
            <p className="text-xs sm:text-sm font-bold text-white">Chat with A.I.R.</p>
            <button onClick={() => setIsChatOpen(false)} className="text-white/70 hover:text-white"><X className="w-4 h-4" /></button>
          </div>
          <p className="text-xs text-white/90 mb-3">Ready to explore your financial journey? Let's chat!</p>
          <div className="flex gap-2">
            <button onClick={() => setIsChatOpen(false)} className="flex-1 bg-white/20 hover:bg-white/30 text-white text-xs font-semibold py-2 rounded-lg">Chat</button>
            <button onClick={() => setLocation("/planner")} className="flex-1 bg-secondary text-slate-950 text-xs font-semibold py-2 rounded-lg hover:bg-secondary/90">Planner</button>
          </div>
        </motion.div>
      )}

      <motion.div className="relative select-none" animate={{ y: [0, -8, 0] }} transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}>
        <motion.div className="absolute -inset-3 bg-gradient-to-br from-cyan-500/30 to-purple-500/30 rounded-full blur-lg" animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }} transition={{ duration: 2.5, repeat: Infinity }} />

        <div className="relative w-20 h-24 bg-gradient-to-br from-cyan-100 to-blue-200 rounded-2xl border-2 border-white/40 flex items-center justify-center shadow-xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-50 to-blue-100 flex flex-col items-center justify-center gap-1">
            <motion.div className="flex gap-3">
              <motion.div className="w-3 h-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}>
                <div className="absolute w-1 h-1 bg-white rounded-full" style={{ left: "25%", top: "25%" }} />
              </motion.div>
              <motion.div className="w-3 h-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}>
                <div className="absolute w-1 h-1 bg-white rounded-full" style={{ left: "25%", top: "25%" }} />
              </motion.div>
            </motion.div>
            <motion.div className="w-4 h-2 border-2 border-purple-600 rounded-b-full" animate={{ scaleY: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} />
          </div>
        </div>

        <motion.div className="absolute -top-1 -right-3 text-lg" animate={{ rotate: [0, 20, 0, 20, 0], y: [0, -5, 0] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 1, delay: 0.3 }} style={{ transformOrigin: "bottom center" }}>👋</motion.div>
      </motion.div>

      <motion.button onClick={() => setIsChatOpen(!isChatOpen)} animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 1.5, repeat: Infinity }} className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white rounded-full p-2 hover:shadow-lg transition" title="Drag me or click to chat">
        <MessageCircle className="w-5 h-5" />
      </motion.button>
    </motion.div>
  );
}
