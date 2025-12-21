import { motion } from "framer-motion";

export default function NeuralNetworkViz() {
  const nodes = {
    input: [
      { id: 1, label: "Fear" },
      { id: 2, label: "Greed" },
      { id: 3, label: "FOMO" },
    ],
    hidden: [
      { id: 4 },
      { id: 5 },
      { id: 6 },
      { id: 7 },
    ],
    output: [
      { id: 8, label: "Market Signal" },
    ],
  };

  const connections = [
    // Input to Hidden
    [1, 4], [1, 5], [1, 6], [1, 7],
    [2, 4], [2, 5], [2, 6], [2, 7],
    [3, 4], [3, 5], [3, 6], [3, 7],
    // Hidden to Output
    [4, 8], [5, 8], [6, 8], [7, 8],
  ];

  const getNodePosition = (layerIndex: number, nodeIndex: number, layerLength: number) => {
    const x = (layerIndex + 1) * 100;
    const totalHeight = 200;
    const spacing = totalHeight / (layerLength + 1);
    const y = spacing * (nodeIndex + 1);
    return { x, y };
  };

  return (
    <div className="w-full h-64 flex items-center justify-center p-8">
      <svg viewBox="0 0 400 220" className="w-full max-w-2xl" style={{ filter: "drop-shadow(0 0 20px rgba(139, 92, 246, 0.2))" }}>
        {/* Connections */}
        {connections.map((conn, i) => {
          let fromPos = { x: 0, y: 0 };
          let toPos = { x: 0, y: 0 };

          // Find from position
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
              strokeWidth="1.5"
              opacity="0.3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1, opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, delay: i * 0.05, repeat: Infinity }}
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
                r="12"
                fill="#8B5CF6"
                animate={{
                  r: [12, 16, 12],
                  boxShadow: [
                    "0 0 0px rgba(139, 92, 246, 0.2)",
                    "0 0 15px rgba(139, 92, 246, 0.8)",
                    "0 0 0px rgba(139, 92, 246, 0.2)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
              />
              <text
                x={pos.x}
                y={pos.y + 25}
                textAnchor="middle"
                fill="#9333EA"
                fontSize="10"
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
              r="8"
              fill="#3B82F6"
              animate={{
                r: [8, 11, 8],
                opacity: [0.5, 1, 0.5],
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
                r="12"
                fill="#10B981"
                animate={{
                  r: [12, 16, 12],
                  boxShadow: [
                    "0 0 0px rgba(16, 185, 129, 0.2)",
                    "0 0 15px rgba(16, 185, 129, 0.8)",
                    "0 0 0px rgba(16, 185, 129, 0.2)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <text
                x={pos.x}
                y={pos.y + 25}
                textAnchor="middle"
                fill="#059669"
                fontSize="10"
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
