import { motion } from "framer-motion";

export default function LargeNeuralProcessing() {
  const nodes = {
    input: [
      { id: 1, label: "Fear", color: "#A78BFA" },
      { id: 2, label: "Greed", color: "#A78BFA" },
      { id: 3, label: "FOMO", color: "#A78BFA" },
    ],
    hidden: [
      { id: 4, color: "#60A5FA" },
      { id: 5, color: "#60A5FA" },
      { id: 6, color: "#60A5FA" },
      { id: 7, color: "#60A5FA" },
    ],
    output: [
      { id: 8, label: "Market Signal", color: "#34D399" },
    ],
  };

  const connections = [
    [1, 4], [1, 5], [1, 6], [1, 7],
    [2, 4], [2, 5], [2, 6], [2, 7],
    [3, 4], [3, 5], [3, 6], [3, 7],
    [4, 8], [5, 8], [6, 8], [7, 8],
  ];

  const getNodePosition = (layerIndex: number, nodeIndex: number, layerLength: number) => {
    const x = (layerIndex + 1) * 200;
    const totalHeight = 500;
    const spacing = totalHeight / (layerLength + 1);
    const y = spacing * (nodeIndex + 1);
    return { x, y };
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="rounded-3xl border overflow-hidden w-full"
      style={{
        backgroundColor: "rgba(10, 0, 30, 0.8)",
        borderColor: "rgba(139, 92, 246, 0.4)",
        boxShadow: "0 20px 80px rgba(139, 92, 246, 0.3)",
      }}
    >
      <div className="relative w-full h-auto py-12 px-4 sm:px-8 flex items-center justify-center">
        <svg viewBox="0 0 1000 600" className="w-full max-w-4xl" style={{ filter: "drop-shadow(0 0 40px rgba(139, 92, 246, 0.4))" }}>
          {/* Background Grid Lines */}
          <defs>
            <linearGradient id="largeGridGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(100, 150, 255, 0.05)" />
              <stop offset="50%" stopColor="rgba(100, 150, 255, 0.1)" />
              <stop offset="100%" stopColor="rgba(100, 150, 255, 0.05)" />
            </linearGradient>
            <filter id="largeGlow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Horizontal Grid Lines */}
          {[...Array(8)].map((_, i) => (
            <line
              key={`gridh-${i}`}
              x1="0"
              y1={`${(i + 1) * 60}`}
              x2="1000"
              y2={`${(i + 1) * 60}`}
              stroke="rgba(100, 150, 255, 0.06)"
              strokeWidth="1"
            />
          ))}

          {/* Vertical Grid Lines */}
          {[...Array(5)].map((_, i) => (
            <line
              key={`gridv-${i}`}
              x1={`${(i + 1) * 180}`}
              y1="0"
              x2={`${(i + 1) * 180}`}
              y2="600"
              stroke="rgba(100, 150, 255, 0.06)"
              strokeWidth="1"
            />
          ))}

          {/* Pulsing Background Circles */}
          {[...Array(3)].map((_, i) => (
            <motion.circle
              key={`pulse-${i}`}
              cx="500"
              cy="300"
              r={150 + i * 100}
              fill="none"
              stroke="rgba(139, 92, 246, 0.08)"
              strokeWidth="1"
              animate={{ r: [150 + i * 100, 180 + i * 100, 150 + i * 100] }}
              transition={{ duration: 5, repeat: Infinity, delay: i * 0.5 }}
            />
          ))}

          {/* Connections with Animation */}
          {connections.map((conn, i) => {
            let fromPos = { x: 0, y: 0 };
            let toPos = { x: 0, y: 0 };

            const [fromId, toId] = conn;
            
            for (let layer in nodes) {
              const layerNodes = nodes[layer as keyof typeof nodes];
              const nodeIndex = layerNodes.findIndex(n => n.id === fromId);
              if (nodeIndex !== -1) {
                const layerIndex = layer === "input" ? 0 : layer === "hidden" ? 1 : 2;
                fromPos = getNodePosition(layerIndex, nodeIndex, layerNodes.length);
              }
            }

            for (let layer in nodes) {
              const layerNodes = nodes[layer as keyof typeof nodes];
              const nodeIndex = layerNodes.findIndex(n => n.id === toId);
              if (nodeIndex !== -1) {
                const layerIndex = layer === "input" ? 0 : layer === "hidden" ? 1 : 2;
                toPos = getNodePosition(layerIndex, nodeIndex, layerNodes.length);
              }
            }

            return (
              <motion.line
                key={i}
                x1={fromPos.x}
                y1={fromPos.y}
                x2={toPos.x}
                y2={toPos.y}
                stroke="#8B5CF6"
                strokeWidth="2"
                opacity="0.3"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0.15, 0.4, 0.15] }}
                transition={{ duration: 3, delay: i * 0.05, repeat: Infinity }}
              />
            );
          })}

          {/* Input Nodes - Left (Emotions) */}
          {nodes.input.map((node, i) => {
            const pos = getNodePosition(0, i, nodes.input.length);
            return (
              <g key={`input-${node.id}`}>
                <motion.circle
                  cx={pos.x}
                  cy={pos.y}
                  r="24"
                  fill={node.color}
                  filter="url(#largeGlow)"
                  animate={{
                    r: [24, 32, 24],
                    opacity: [0.7, 1, 0.7],
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
                />
                <text
                  x={pos.x - 80}
                  y={pos.y + 8}
                  textAnchor="end"
                  fill={node.color}
                  fontSize="18"
                  fontWeight="bold"
                  fontFamily="Poppins"
                >
                  {node.label}
                </text>
              </g>
            );
          })}

          {/* Hidden Nodes - Middle (Processing) */}
          {nodes.hidden.map((node, i) => {
            const pos = getNodePosition(1, i, nodes.hidden.length);
            return (
              <motion.circle
                key={`hidden-${node.id}`}
                cx={pos.x}
                cy={pos.y}
                r="18"
                fill={node.color}
                filter="url(#largeGlow)"
                animate={{
                  r: [18, 24, 18],
                  opacity: [0.5, 0.9, 0.5],
                }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.25 }}
              />
            );
          })}

          {/* Output Node - Right (Market Signal) */}
          {nodes.output.map((node, i) => {
            const pos = getNodePosition(2, i, nodes.output.length);
            return (
              <g key={`output-${node.id}`}>
                <motion.circle
                  cx={pos.x}
                  cy={pos.y}
                  r="28"
                  fill={node.color}
                  filter="url(#largeGlow)"
                  animate={{
                    r: [28, 36, 28],
                    opacity: [0.8, 1, 0.8],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <text
                  x={pos.x + 80}
                  y={pos.y + 8}
                  textAnchor="start"
                  fill={node.color}
                  fontSize="18"
                  fontWeight="bold"
                  fontFamily="Poppins"
                >
                  {node.label}
                </text>
              </g>
            );
          })}

          {/* Layer Labels */}
          <text x="50" y="580" fill="rgba(255,255,255,0.4)" fontSize="14" textAnchor="start">
            Emotion Input
          </text>
          <text x="380" y="580" fill="rgba(255,255,255,0.4)" fontSize="14" textAnchor="middle">
            Neural Processing
          </text>
          <text x="850" y="580" fill="rgba(255,255,255,0.4)" fontSize="14" textAnchor="end">
            Market Output
          </text>
        </svg>
      </div>

      {/* Title Below */}
      <div className="text-center px-4 sm:px-8 pb-8">
        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">Neural Processing Network</h3>
        <p className="text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
          A.I.R analyzes your emotions (Fear, Greed, FOMO) through advanced neural networks to generate market-aligned investment signals
        </p>
      </div>
    </motion.div>
  );
}
