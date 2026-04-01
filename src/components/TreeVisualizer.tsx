import React from 'react';
import { motion } from 'framer-motion';
import { useVisualizerStore } from '../store/useVisualizerStore';
import { TreeNode } from '../types';

export const TreeVisualizer: React.FC = () => {
  const { treeData, currentStep, steps } = useVisualizerStore();
  
  const visitedNodes = new Set<string>();
  let currentNode: string | null = null;

  for (let i = 0; i <= currentStep; i++) {
    const step = steps[i];
    if (!step) continue;
    if (step.type === 'visit' && step.node) {
      visitedNodes.add(step.node.toString());
      currentNode = step.node.toString();
    }
  }

  const renderNode = (node: TreeNode, x: number, y: number, level: number, width: number) => {
    const isVisited = visitedNodes.has(node.id);
    const isCurrent = currentNode === node.id;
    const horizontalSpacing = width / 2;

    return (
      <g key={node.id}>
        {node.left && (
          <>
            <motion.line
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              x1={x}
              y1={y}
              x2={x - horizontalSpacing}
              y2={y + 120}
              className={`stroke-[2px] transition-colors duration-500 ${
                isVisited ? 'stroke-blue-500/30' : 'stroke-white/10'
              }`}
            />
            {renderNode(node.left, x - horizontalSpacing, y + 120, level + 1, horizontalSpacing)}
          </>
        )}
        {node.right && (
          <>
            <motion.line
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              x1={x}
              y1={y}
              x2={x + horizontalSpacing}
              y2={y + 120}
              className={`stroke-[2px] transition-colors duration-500 ${
                isVisited ? 'stroke-blue-500/30' : 'stroke-white/10'
              }`}
            />
            {renderNode(node.right, x + horizontalSpacing, y + 120, level + 1, horizontalSpacing)}
          </>
        )}
        
        <motion.g
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="cursor-default"
        >
          {isCurrent && (
            <motion.circle
              cx={x}
              cy={y}
              r={40}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="fill-blue-500/30"
            />
          )}

          <motion.circle
            cx={x}
            cy={y}
            r={32}
            className={`fill-[#0A0A0A] stroke-[2px] transition-all duration-500 ${
              isCurrent 
                ? 'stroke-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]' 
                : isVisited 
                  ? 'stroke-green-500/60' 
                  : 'stroke-white/15'
            }`}
            animate={{
              scale: isCurrent ? 1.1 : 1,
            }}
          />
          
          <text
            x={x}
            y={y}
            dy=".3em"
            textAnchor="middle"
            className={`text-[12px] font-mono font-black transition-colors duration-500 pointer-events-none ${
              isCurrent ? 'fill-blue-400' : isVisited ? 'fill-green-400' : 'fill-white/70'
            }`}
          >
            {node.value}
          </text>
        </motion.g>
      </g>
    );
  };

  return (
    <div className="relative w-full h-full bg-black/40 rounded-[3rem] border border-white/5 overflow-hidden shadow-inner group">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03),transparent)] pointer-events-none" />
      
      <div className="w-full h-full overflow-auto p-6 flex items-center justify-center">
        <svg viewBox="0 0 2400 1200" className="w-full h-full max-w-none" preserveAspectRatio="xMidYMid meet">
          <g transform="translate(1200, 100)">
            {treeData && renderNode(treeData, 0, 0, 0, 1000)}
          </g>
        </svg>
      </div>
      
      {steps[currentStep]?.description && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          key={currentStep}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-3 bg-black/80 border border-white/10 rounded-xl backdrop-blur-xl shadow-2xl flex items-center gap-3 min-w-[250px]"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
          <p className="text-xs text-white/90 font-mono text-center flex-1">
            {steps[currentStep].description}
          </p>
        </motion.div>
      )}

      {/* Navigation Hint */}
      <div className="absolute top-8 right-8 flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
        <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
        <span className="text-[10px] text-white/40 font-mono uppercase tracking-[0.2em]">Scroll to explore tree</span>
      </div>
    </div>
  );
};
