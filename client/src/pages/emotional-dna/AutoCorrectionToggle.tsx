import { motion } from "framer-motion";
import { Shield, ShieldOff } from "lucide-react";
import { Switch } from "@/components/ui/switch";

interface AutoCorrectionToggleProps {
  enabled: boolean;
  onToggle: () => void;
  isLoading?: boolean;
}

export function AutoCorrectionToggle({ enabled, onToggle, isLoading = false }: AutoCorrectionToggleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 p-6 backdrop-blur-sm"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 to-purple-500/10" />
      
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-4">
          {enabled ? (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/50"
            >
              <Shield className="h-6 w-6 text-white" />
            </motion.div>
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5">
              <ShieldOff className="h-6 w-6 text-white/50" />
            </div>
          )}
          
          <div>
            <h3 className="text-lg font-semibold text-white">
              {enabled ? "AUTO-CORRECTION ACTIVE" : "AUTO-CORRECTION OFF"}
            </h3>
            <p className="text-sm text-white/60">
              {enabled
                ? "Emotional decisions will be blocked"
                : "All decisions permitted"}
            </p>
          </div>
        </div>
        
        <Switch
          checked={enabled}
          onCheckedChange={onToggle}
          disabled={isLoading}
          className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-indigo-500 data-[state=checked]:to-purple-600"
        />
      </div>
      
      {enabled && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-3"
        >
          <p className="text-xs text-indigo-200">
            🛡️ Protection enabled: Panic sells and FOMO buys will be intercepted
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}
