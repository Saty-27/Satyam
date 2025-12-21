import { motion } from "framer-motion";
import { Brain, Activity, TrendingDown, Loader2, Download, Zap } from "lucide-react";
import { useState, useEffect } from "react";
import { useEmotionalDNA } from "@/hooks/useEmotionalDNA";
import { AutoCorrectionToggle } from "./AutoCorrectionToggle";
import { DNAPatternCard } from "./DNAPatternCard";
import { DNAInsight } from "./DNAInsight";
import { BiasTimeline } from "./BiasTimeline";
import { DNAChart } from "./DNAChart";
import { ProcessingScreen } from "./ProcessingScreen";
import { AnimatedCounter } from "./AnimatedCounter";
import { getStabilityScoreColor, getStabilityScoreLabel } from "@/lib/emotionalDNA";
import { Button } from "@/components/ui/button";

export default function EmotionalDNA() {
  const { dna, isLoading, toggleAutoCorrection, isTogglingCorrection } = useEmotionalDNA();
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [showProcessing, setShowProcessing] = useState(true);

  useEffect(() => {
    if (!isLoading && showProcessing) {
      const timer = setTimeout(() => setShowProcessing(false), 2500); // Total processing time - 2.5 seconds
      return () => clearTimeout(timer);
    } else if (isLoading) {
      setShowProcessing(true);
    }
  }, [isLoading, showProcessing]);

  const generatePDF = async () => {
    setIsGeneratingPDF(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const jsPDF = (await import("jspdf")).jsPDF;
      
      const element = document.getElementById("emotional-dna-report");
      if (!element) return;
      
      const canvas = await html2canvas(element, { 
        scale: 2,
        backgroundColor: "#0f172a",
        logging: false
      });
      
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });
      
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth - 20;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      let heightLeft = imgHeight;
      let position = 10;
      
      const imgData = canvas.toDataURL("image/png");
      
      while (heightLeft > 0) {
        pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight);
        heightLeft -= pageHeight - 20;
        position = heightLeft > 0 ? -pageHeight + 20 : 0;
        if (heightLeft > 0) pdf.addPage();
      }
      
      pdf.save(`Emotional-DNA-Report-${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  if (isLoading || showProcessing) {
    return <ProcessingScreen />;
  }

  if (!dna) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950">
        <div className="text-center">
          <p className="text-white/70">Failed to load Emotional DNA</p>
        </div>
      </div>
    );
  }

  const stabilityColor = getStabilityScoreColor(dna.stabilityScore);
  const stabilityLabel = getStabilityScoreLabel(dna.stabilityScore);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950" id="emotional-dna-report">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <Brain className="h-12 w-12 text-indigo-500" style={{ transform: 'scaleX(-1)' }} />
            <div>
              <p className="text-sm text-indigo-300 mb-2">Investor Profile</p>
              <h1 
                className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-5xl font-bold text-transparent"
                style={{ fontFamily: 'Orbitron, sans-serif' }}
              >
                🧬 Emotional DNA
              </h1>
              <p className="text-xl font-semibold text-white mt-2">Satyam</p>
              <p className="text-lg text-white/70">
                Understand your investment psychology and behavioral patterns
              </p>
            </div>
          </div>
          
          <Button
            onClick={generatePDF}
            disabled={isGeneratingPDF}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg"
          >
            <Download className="h-5 w-5" />
            {isGeneratingPDF ? "Generating..." : "Download PDF"}
          </Button>
        </motion.div>

        {/* Welcome/Overview Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mb-8 rounded-2xl border border-white/10 bg-gradient-to-br from-blue-900/20 to-indigo-900/20 p-6 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-semibold text-white">📚 Understanding Your Emotional DNA</h2>
            <motion.div
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30"
            >
              <Zap className="h-3 w-3 text-indigo-400" />
              <span className="text-xs text-indigo-300 font-semibold">LIVE DATA</span>
            </motion.div>
          </div>
          <p className="text-sm text-white/80 leading-relaxed mb-3">
            Your Emotional DNA shows how emotions affect your investment decisions. Below you'll see your patterns, events, and exact moments when emotions influenced you - both positively and negatively. This data helps you understand yourself better and make smarter choices.
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2 text-white/70">
              <span className="text-cyan-400">✓</span> Higher score = Better emotional control
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <span className="text-cyan-400">✓</span> Low score = Practice auto-correction
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <span className="text-cyan-400">✓</span> 5 Patterns tracked daily
            </div>
            <div className="flex items-center gap-2 text-white/70">
              <span className="text-cyan-400">✓</span> Scroll down to see all your emotional events
            </div>
          </div>
        </motion.div>

        {/* Main Score Card */}
        <div className="mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative overflow-hidden rounded-2xl border border-white/20 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 p-8 backdrop-blur-sm"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/20 via-transparent to-transparent" />
            
            <div className="relative">
              <div className="mb-6 text-center">
                <p className="mb-2 text-sm font-medium uppercase tracking-wider text-white/60">
                  Your Emotional Stability Score
                </p>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 100, delay: 1 }}
                  className="mb-2 flex items-baseline justify-center"
                >
                  <span 
                    className="text-7xl font-bold"
                    style={{ 
                      color: stabilityColor,
                      textShadow: `0 0 40px ${stabilityColor}60`
                    }}
                  >
                    <AnimatedCounter value={dna.stabilityScore} duration={1} delay={1} />
                  </span>
                  <span className="ml-2 text-3xl text-white/40">/ 100</span>
                </motion.div>
                <p 
                  className="text-lg font-semibold"
                  style={{ color: stabilityColor }}
                >
                  {stabilityLabel}
                </p>
                <p className="text-xs text-white/50 mt-2">
                  Based on {dna.biasHistory.length} real trading emotions tracked
                </p>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="rounded-lg border border-white/10 bg-white/5 p-4 text-center hover:bg-white/10 transition-all"
                >
                  <Activity className="mx-auto mb-2 h-6 w-6 text-indigo-400" />
                  <p className="text-2xl font-bold text-white">{dna.patterns.length}</p>
                  <p className="text-xs text-white/60 mt-1">Emotional Patterns</p>
                  <p className="text-xs text-white/40 mt-1">Behavior types detected</p>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.35 }}
                  className="rounded-lg border border-white/10 bg-white/5 p-4 text-center hover:bg-white/10 transition-all"
                >
                  <TrendingDown className="mx-auto mb-2 h-6 w-6 text-purple-400" />
                  <p className="text-2xl font-bold text-white">{dna.biasHistory.length}</p>
                  <p className="text-xs text-white/60 mt-1">Emotional Events</p>
                  <p className="text-xs text-white/40 mt-1">Times emotions influenced trades</p>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 }}
                  className="rounded-lg border border-white/10 bg-white/5 p-4 text-center hover:bg-white/10 transition-all"
                >
                  <Brain className="mx-auto mb-2 h-6 w-6 text-pink-400" />
                  <p className="text-2xl font-bold capitalize text-white">{dna.riskLevel}</p>
                  <p className="text-xs text-white/60 mt-1">Emotional Risk Level</p>
                  <p className="text-xs text-white/40 mt-1">How much emotions affect you</p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mb-8">
          <AutoCorrectionToggle
            enabled={dna.autoCorrection}
            onToggle={toggleAutoCorrection}
            isLoading={isTogglingCorrection}
          />
        </div>

        <div className="mb-8">
          <h2 className="mb-6 text-2xl font-semibold text-white">Detected Patterns</h2>
          {dna.patterns.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {dna.patterns.map((pattern, index) => (
                <DNAPatternCard key={pattern.type} pattern={pattern} index={index} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-white/10 bg-slate-900/50 p-12 text-center">
              <p className="text-white/50">No patterns detected yet. Continue trading to build your profile.</p>
            </div>
          )}
        </div>

        <div className="mb-8">
          <h2 className="mb-6 text-2xl font-semibold text-white">Analytics & Insights</h2>
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <DNAChart events={dna.biasHistory} />
            </div>
            
            <div className="lg:col-span-1">
              <DNAInsight dna={dna} />
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-6 text-2xl font-semibold text-white">Event History</h2>
          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/50 p-6 backdrop-blur-sm">
            <BiasTimeline events={dna.biasHistory} />
          </div>
        </div>
      </div>
    </div>
  );
}
