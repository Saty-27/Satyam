import { motion } from "framer-motion";
import { Shield, Lock, Globe, CheckCircle2 } from "lucide-react";

export default function TrustBadges() {
  const trustPoints = [
    {
      icon: Shield,
      title: "SEBI Compliant",
      description: "Regulated risk disclosures and compliance",
      color: "#6C63FF"
    },
    {
      icon: Globe,
      title: "Global Sentiment Engine",
      description: "Real-time market sentiment from 50+ sources",
      color: "#00F5A0"
    },
    {
      icon: Lock,
      title: "Bank-Grade Encryption",
      description: "256-bit SSL security for all transactions",
      color: "#4ECDC4"
    },
    {
      icon: CheckCircle2,
      title: "Verified Analytics",
      description: "AI models audited by independent experts",
      color: "#FFD93D"
    }
  ];

  return (
    <div className="relative py-16 px-4 sm:px-6 bg-gradient-to-r from-blue-500/5 to-purple-500/5">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Why Investors Trust A.I.R.</h2>
          <p className="text-muted-foreground">Enterprise-grade security and compliance</p>
        </motion.div>

        {/* Trust Badges Grid */}
        <div className="grid md:grid-cols-4 gap-4">
          {trustPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-lg p-6 border border-white/10 backdrop-blur-xl text-center"
              style={{
                borderColor: `${point.color}40`,
              }}
            >
              {/* Icon */}
              <motion.div
                className="flex justify-center mb-4"
                animate={{
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2,
                }}
              >
                <div
                  className="p-3 rounded-lg"
                  style={{
                    background: `${point.color}20`,
                  }}
                >
                  <point.icon className="h-6 w-6" style={{ color: point.color }} />
                </div>
              </motion.div>

              {/* Title */}
              <h3 className="font-bold mb-2">{point.title}</h3>

              {/* Description */}
              <p className="text-xs text-muted-foreground">{point.description}</p>

              {/* Checkmark */}
              <motion.div
                className="mt-4 text-emerald-400"
                animate={{
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <CheckCircle2 className="h-4 w-4 mx-auto" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Trust Statement */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-muted-foreground text-sm mt-8"
        >
          Trusted by 10,000+ investors managing ₹500+ Cr in assets
        </motion.p>
      </div>
    </div>
  );
}
