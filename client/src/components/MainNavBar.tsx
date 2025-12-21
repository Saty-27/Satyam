import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Brain, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MainNavBar() {
  const [, setLocation] = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-sm border-b"
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        borderColor: "rgba(255, 255, 255, 0.1)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <motion.div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setLocation("/")}
          whileHover={{ scale: 1.05 }}
        >
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <span className="text-base font-bold text-white">A.I.R.</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Go Planner", href: "/planner", external: false },
            { label: "My Emotion", href: "/emotional-dna", external: false },
            { label: "Market Emotion", href: "/market", external: false },
            { label: "Learn: Wealth Ascension", href: "/learn", external: false },
          ].map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                className="text-sm transition"
                style={{ color: "rgba(255, 255, 255, 0.7)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255, 255, 255, 0.7)")}
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.label}
                onClick={() => setLocation(item.href)}
                className="text-sm transition"
                style={{ color: "rgba(255, 255, 255, 0.7)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "white")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255, 255, 255, 0.7)")}
              >
                {item.label}
              </button>
            )
          )}
        </div>

        <div className="flex items-center gap-4">
          <Button
            onClick={() => setLocation("/planner")}
            className="hidden sm:flex px-6 py-2 text-sm font-medium text-black rounded-full transition hover:shadow-lg"
            style={{
              backgroundColor: "white",
              background: "linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%)",
            }}
          >
            Start for Free
          </Button>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="md:hidden border-t py-4 px-6"
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            borderColor: "rgba(255, 255, 255, 0.1)",
          }}
        >
          <div className="space-y-4">
            {[
              { label: "Go Planner", href: "/planner", external: false },
              { label: "My Emotion", href: "/emotional-dna", external: false },
              { label: "Market Emotion", href: "/market", external: false },
              { label: "Learn: Wealth Ascension", href: "/learn", external: false },
            ].map((item) =>
              item.external ? (
                <a key={item.label} href={item.href} className="block text-sm" style={{ color: "rgba(255, 255, 255, 0.7)" }}>
                  {item.label}
                </a>
              ) : (
                <button key={item.label} onClick={() => { setLocation(item.href); setIsMenuOpen(false); }} className="block text-sm w-full text-left" style={{ color: "rgba(255, 255, 255, 0.7)" }}>
                  {item.label}
                </button>
              )
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
