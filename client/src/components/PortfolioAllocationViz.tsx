import { motion } from "framer-motion";

export default function PortfolioAllocationViz() {
  const sectors = [
    { name: "Tech", before: 35, after: 28, color: "from-blue-500 to-blue-400" },
    { name: "Finance", before: 25, after: 32, color: "from-green-500 to-green-400" },
    { name: "Healthcare", before: 20, after: 22, color: "from-purple-500 to-purple-400" },
    { name: "Energy", before: 20, after: 18, color: "from-yellow-500 to-yellow-400" },
  ];

  return (
    <div className="w-full space-y-8">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Before A.I.R */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-lg font-bold mb-6 text-red-400">Before A.I.R (Emotional)</h3>
          <div className="space-y-4">
            {sectors.map((sector, i) => (
              <div key={`before-${i}`}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold">{sector.name}</span>
                  <span className="text-xs text-gray-400">{sector.before}%</span>
                </div>
                <motion.div
                  className="h-3 rounded-full bg-gray-700 overflow-hidden"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <motion.div
                    className={`h-full bg-gradient-to-r ${sector.color} opacity-60`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${sector.before}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                  />
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* After A.I.R */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-lg font-bold mb-6 text-green-400">After A.I.R (Optimized)</h3>
          <div className="space-y-4">
            {sectors.map((sector, i) => (
              <div key={`after-${i}`}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold">{sector.name}</span>
                  <motion.span
                    className="text-xs font-bold text-green-400"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    {sector.after}%
                  </motion.span>
                </div>
                <motion.div
                  className="h-3 rounded-full bg-gray-700 overflow-hidden"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <motion.div
                    className={`h-full bg-gradient-to-r ${sector.color}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${sector.after}%` }}
                    animate={{
                      boxShadow: [
                        `inset 0 0 0px rgba(34, 197, 94, 0)`,
                        `inset 0 0 10px rgba(34, 197, 94, 0.5)`,
                        `inset 0 0 0px rgba(34, 197, 94, 0)`,
                      ]
                    }}
                    transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                  />
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Smart Shifts Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="bg-gradient-to-r from-blue-500/10 to-green-500/10 rounded-lg p-6 border border-blue-500/30"
      >
        <h4 className="font-bold mb-3 text-blue-300">A.I.R Smart Shifts:</h4>
        <ul className="space-y-2 text-sm text-gray-300">
          <li>✓ Reduced emotional Tech overweight from 35% → 28%</li>
          <li>✓ Increased stable Finance allocation from 25% → 32%</li>
          <li>✓ Maintained Healthcare & Energy for portfolio stability</li>
        </ul>
      </motion.div>
    </div>
  );
}
