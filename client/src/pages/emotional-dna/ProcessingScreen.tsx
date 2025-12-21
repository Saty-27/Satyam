import { motion } from "framer-motion";
import { Loader2, Brain, TrendingDown, Zap } from "lucide-react";
import { useState, useEffect } from "react";

interface ProcessingStep {
  id: string;
  label: string;
  icon: React.ReactNode;
  duration: number;
}

const processingSteps: ProcessingStep[] = [
  { id: "history", label: "Analyzing trading history...", icon: <TrendingDown className="h-5 w-5" />, duration: 400 },
  { id: "patterns", label: "Detecting emotional patterns...", icon: <Brain className="h-5 w-5" />, duration: 500 },
  { id: "stability", label: "Computing stability score...", icon: <Zap className="h-5 w-5" />, duration: 400 },
  { id: "insights", label: "Generating personalized insights...", icon: <Loader2 className="h-5 w-5" />, duration: 300 },
];

export function ProcessingScreen() {
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState<string>(processingSteps[0].id);

  useEffect(() => {
    let currentIndex = 0;
    const totalDuration = processingSteps.reduce((acc, step) => acc + step.duration, 0);

    let elapsedTime = 0;

    processingSteps.forEach((step, index) => {
      const delay = elapsedTime;
      const timer1 = setTimeout(() => {
        setCurrentStep(step.id);
      }, delay);

      const timer2 = setTimeout(() => {
        setCompletedSteps((prev) => [...prev, step.id]);
      }, delay + step.duration);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    });

    return () => {};
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center max-w-md"
      >
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center"
            >
              <Brain className="w-8 h-8 text-white" />
            </motion.div>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Analyzing Your Emotions</h2>
          <p className="text-white/60">Processing your trading psychology in real-time...</p>
        </motion.div>

        {/* Processing Steps */}
        <div className="space-y-4 mb-8">
          {processingSteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className="relative"
            >
              <div className={`flex items-center gap-3 p-4 rounded-lg border transition-all ${
                completedSteps.includes(step.id)
                  ? "border-green-500/50 bg-green-500/10"
                  : currentStep === step.id
                  ? "border-indigo-500/50 bg-indigo-500/10"
                  : "border-white/10 bg-white/5"
              }`}>
                <motion.div
                  animate={currentStep === step.id ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 1, repeat: Infinity }}
                  className={`flex-shrink-0 ${
                    completedSteps.includes(step.id)
                      ? "text-green-400"
                      : currentStep === step.id
                      ? "text-indigo-400 animate-spin"
                      : "text-white/40"
                  }`}
                >
                  {completedSteps.includes(step.id) ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5"
                    >
                      ✓
                    </motion.div>
                  ) : (
                    step.icon
                  )}
                </motion.div>
                <span className={`text-sm font-medium ${
                  completedSteps.includes(step.id)
                    ? "text-green-400"
                    : currentStep === step.id
                    ? "text-indigo-300"
                    : "text-white/60"
                }`}>
                  {step.label}
                </span>
              </div>

              {/* Progress bar for current step */}
              {currentStep === step.id && !completedSteps.includes(step.id) && (
                <motion.div
                  className="h-1 mt-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: step.duration / 1000, ease: "linear" }}
                  style={{ transformOrigin: "left" }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Progress indicator */}
        <div className="w-full bg-white/10 rounded-full h-1">
          <motion.div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${(completedSteps.length / processingSteps.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </motion.div>
    </div>
  );
}
