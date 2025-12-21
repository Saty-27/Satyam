import { motion } from "framer-motion";

export default function HeroNeuralNetwork() {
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
    const x = (layerIndex + 1) * 120;
    const totalHeight = 280;
    const spacing = totalHeight / (layerLength + 1);
    const y = spacing * (nodeIndex + 1);
    return { x, y };
  };

  return (
    <div className="w-full h-80 flex items-center justify-center">
      <svg viewBox="0 0 480 300" className="w-full max-w-3xl" style={{ filter: "drop-shadow(0 0 30px rgba(139, 92, 246, 0.3))" }}>
        {/* Grid Lines */}
        <defs>
          <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(100, 150, 255, 0.1)" />
            <stop offset="50%" stopColor="rgba(100, 150, 255, 0.2)" />
            <stop offset="100%" stopColor="rgba(100, 150, 255, 0.1)" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Horizontal Grid Lines */}
        {[...Array(5)].map((_, i) => (
          <line
            key={`gridh-${i}`}
            x1="0"
            y1={`${(i + 1) * 50}`}
            x2="480"
            y2={`${(i + 1) * 50}`}
            stroke="rgba(100, 150, 255, 0.08)"
            strokeWidth="1"
          />
        ))}

        {/* Connections */}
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
              stroke="#7C3AED"
              strokeWidth="1.5"
              opacity="0.4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1, opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 2.5, delay: i * 0.05, repeat: Infinity }}
            />
          );
        })}

        {/* Input Nodes */}
        {nodes.input.map((node, i) => {
          const pos = getNodePosition(0, i, nodes.input.length);
          return (
            <g key={`input-${node.id}`}>
              <motion.circle
                cx={pos.x}
                cy={pos.y}
                r="14"
                fill={node.color}
                filter="url(#glow)"
                animate={{
                  r: [14, 18, 14],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2 }}
              />
              <text
                x={pos.x - 40}
                y={pos.y + 5}
                textAnchor="end"
                fill={node.color}
                fontSize="12"
                fontWeight="bold"
              >
                {node.label}
              </text>
            </g>
          );
        })}

        {/* Hidden Nodes */}
        {nodes.hidden.map((node, i) => {
          const pos = getNodePosition(1, i, nodes.hidden.length);
          return (
            <motion.circle
              key={`hidden-${node.id}`}
              cx={pos.x}
              cy={pos.y}
              r="10"
              fill={node.color}
              filter="url(#glow)"
              animate={{
                r: [10, 13, 10],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.15 }}
            />
          );
        })}

        {/* Output Nodes */}
        {nodes.output.map((node, i) => {
          const pos = getNodePosition(2, i, nodes.output.length);
          return (
            <g key={`output-${node.id}`}>
              <motion.circle
                cx={pos.x}
                cy={pos.y}
                r="14"
                fill={node.color}
                filter="url(#glow)"
                animate={{
                  r: [14, 18, 14],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
              <text
                x={pos.x + 40}
                y={pos.y + 5}
                textAnchor="start"
                fill={node.color}
                fontSize="12"
                fontWeight="bold"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
