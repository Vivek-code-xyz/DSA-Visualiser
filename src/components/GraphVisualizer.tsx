import React from 'react';
import { motion } from 'framer-motion';
import { useVisualizerStore } from '../store/useVisualizerStore';

export const GraphVisualizer: React.FC = () => {
  const { graphData, currentStep, steps } = useVisualizerStore();
  
  const visitedNodes = new Set<string>();
  const activeEdges = new Set<string>();
  const pathEdges = new Set<string>();
  let currentNode: string | null = null;

  for (let i = 0; i <= currentStep; i++) {
    const step = steps[i];
    if (!step) continue;
    if (step.type === 'visit' && step.node) {
      visitedNodes.add(step.node.toString());
      currentNode = step.node.toString();
    }
    if (step.type === 'edge' && step.edge) {
      activeEdges.add(`${step.edge[0]}-${step.edge[1]}`);
      activeEdges.add(`${step.edge[1]}-${step.edge[0]}`);
    }
    if (step.type === 'highlight' && step.edge) {
      pathEdges.add(`${step.edge[0]}-${step.edge[1]}`);
      pathEdges.add(`${step.edge[1]}-${step.edge[0]}`);
    }
  }

  return (
    <div className="relative w-full h-full bg-black/40 rounded-[3rem] border border-white/5 overflow-hidden flex items-center justify-center">
      <svg className="w-full h-full" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid meet">
        {/* Edges */}
        {graphData.edges.map((edge, idx) => {
          const source = graphData.nodes.find(n => n.id === edge.source)!;
          const target = graphData.nodes.find(n => n.id === edge.target)!;
          const isActive = activeEdges.has(`${edge.source}-${edge.target}`);
          const isPath = pathEdges.has(`${edge.source}-${edge.target}`);
          
          return (
            <motion.line
              key={idx}
              x1={source.x}
              y1={source.y}
              x2={target.x}
              y2={target.y}
              stroke={isPath ? '#a855f7' : isActive ? '#3b82f6' : 'rgba(255,255,255,0.1)'}
              strokeWidth={isPath ? 12 : isActive ? 9 : 3}
              initial={false}
              animate={{ stroke: isPath ? '#a855f7' : isActive ? '#3b82f6' : 'rgba(255,255,255,0.1)' }}
            />
          );
        })}

        {/* Nodes */}
        {graphData.nodes.map((node) => {
          const isVisited = visitedNodes.has(node.id);
          const isCurrent = currentNode === node.id;
          
          return (
            <g key={node.id}>
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={30}
                fill={isCurrent ? '#a855f7' : isVisited ? '#22c55e' : '#000'}
                stroke={isCurrent ? '#a855f7' : isVisited ? '#22c55e' : 'rgba(255,255,255,0.3)'}
                strokeWidth={2}
                initial={false}
                animate={{
                  fill: isCurrent ? '#a855f7' : isVisited ? '#22c55e' : '#000',
                  stroke: isCurrent ? '#a855f7' : isVisited ? '#22c55e' : 'rgba(255,255,255,0.3)',
                  scale: isCurrent ? 1.2 : 1
                }}
              />
              <text
                x={node.x}
                y={node.y}
                dy=".3em"
                textAnchor="middle"
                fill="white"
                className="text-xs font-black pointer-events-none"
              >
                {node.id}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
