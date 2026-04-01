import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVisualizerStore } from '../store/useVisualizerStore';

interface TreeNode {
  id: string;
  label: string;
  children: TreeNode[];
  isActive?: boolean;
  result?: any;
  isCompleted?: boolean;
}

export const RecursionVisualizer: React.FC = () => {
  const { currentStep, steps } = useVisualizerStore();
  
  const currentStepInfo = steps[currentStep];
  const tree = currentStepInfo?.tree;

  // Calculate tree bounds for dynamic viewBox
  const treeBounds = useMemo(() => {
    if (!tree) return { minX: -500, maxX: 500, minY: 0, maxY: 500 };
    
    const getBounds = (node: TreeNode, x: number, y: number, width: number): { minX: number, maxX: number, minY: number, maxY: number } => {
      let bounds = { minX: x - 60, maxX: x + 60, minY: y - 60, maxY: y + 100 };
      const childCount = node.children.length;
      const childWidth = Math.max(width / Math.max(childCount, 1), 140);
      
      node.children.forEach((child, i) => {
        const childX = x + (i - (childCount - 1) / 2) * childWidth;
        const childY = y + 200;
        const childBounds = getBounds(child, childX, childY, childWidth);
        bounds.minX = Math.min(bounds.minX, childBounds.minX);
        bounds.maxX = Math.max(bounds.maxX, childBounds.maxX);
        bounds.minY = Math.min(bounds.minY, childBounds.minY);
        bounds.maxY = Math.max(bounds.maxY, childBounds.maxY);
      });
      return bounds;
    };

    const bounds = getBounds(tree, 0, 0, 1000);
    // Add padding
    return {
      minX: bounds.minX - 100,
      maxX: bounds.maxX + 100,
      minY: bounds.minY - 50,
      maxY: bounds.maxY + 100
    };
  }, [tree]);

  // Extract call stack from tree
  const callStack = useMemo(() => {
    const stack: string[] = [];
    const findActive = (node: TreeNode) => {
      if (node.isActive) {
        stack.push(node.label);
      }
      node.children.forEach(findActive);
    };
    if (tree) findActive(tree);
    return stack;
  }, [tree]);

  if (!tree) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-white/30 italic">
        Recursion visualization will appear here...
      </div>
    );
  }

  const renderNode = (node: TreeNode, x: number, y: number, level: number, width: number) => {
    const childCount = node.children.length;
    const childWidth = Math.max(width / Math.max(childCount, 1), 140);

    return (
      <g key={node.id}>
        {/* Lines to children */}
        {node.children.map((child, i) => {
          const childX = x + (i - (childCount - 1) / 2) * childWidth;
          const childY = y + 200;
          return (
            <motion.line
              key={`${node.id}-${child.id}`}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              x1={x}
              y1={y}
              x2={childX}
              y2={childY}
              className={`stroke-[3] transition-colors duration-500 ${
                child.isActive || child.isCompleted ? 'stroke-blue-500/50' : 'stroke-white/10'
              }`}
            />
          );
        })}

        {/* Node group */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 12, stiffness: 200 }}
          className="cursor-default"
        >
          {/* Glow effect for active node */}
          {node.isActive && (
            <motion.circle
              cx={x}
              cy={y}
              r="50"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.4, 0.1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="fill-blue-500/30"
            />
          )}

          <circle
            cx={x}
            cy={y}
            r="40"
            className={`fill-[#0A0A0A] stroke-[3] transition-all duration-500 ${
              node.isActive 
                ? 'stroke-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.8)]' 
                : node.isCompleted 
                  ? 'stroke-green-500/60' 
                  : 'stroke-white/15'
            }`}
          />
          
          <text
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            className={`text-[16px] font-mono font-black transition-colors duration-500 ${
              node.isActive ? 'fill-blue-400' : 'fill-white/80'
            }`}
          >
            {node.label}
          </text>

          {/* Result badge */}
          {node.result !== undefined && (
            <motion.g
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
            >
              <rect
                x={x - 35}
                y={y + 35}
                width="70"
                height="24"
                rx="12"
                className="fill-green-500/10 stroke stroke-green-500/40 stroke-1"
              />
              <text
                x={x}
                y={y + 51}
                textAnchor="middle"
                className="text-[11px] font-mono fill-green-400 font-black"
              >
                {node.result}
              </text>
            </motion.g>
          )}
        </motion.g>

        {/* Render children */}
        {node.children.map((child, i) => {
          const childX = x + (i - (childCount - 1) / 2) * childWidth;
          const childY = y + 200;
          return renderNode(child, childX, childY, level + 1, childWidth);
        })}
      </g>
    );
  };

  const viewBox = `${treeBounds.minX} ${treeBounds.minY} ${treeBounds.maxX - treeBounds.minX} ${treeBounds.maxY - treeBounds.minY}`;

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full h-full">
      {/* Main Visualization Area */}
      <div className="flex-1 flex flex-col gap-4 h-full">
        {currentStepInfo?.description && (
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="px-6 py-3 bg-blue-500/5 border border-blue-500/20 rounded-2xl text-blue-400 text-xs md:text-sm font-mono shadow-xl backdrop-blur-md flex items-center gap-3"
          >
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shrink-0" />
            <span className="truncate">{currentStepInfo.description}</span>
          </motion.div>
        )}

        <div className="flex-1 bg-black/40 rounded-[2.5rem] border border-white/5 p-4 md:p-8 overflow-y-auto overflow-x-hidden relative group shadow-inner flex flex-col">
          <div className="flex-1 w-full min-h-0">
            <svg 
              viewBox={viewBox}
              className="w-full h-auto min-h-full"
              preserveAspectRatio="xMidYMid meet"
            >
              {renderNode(tree, 0, 0, 0, 1000)}
            </svg>
          </div>
          
          {/* Navigation Hint */}
          <div className="absolute bottom-6 right-6 flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
            <div className="w-1 h-1 rounded-full bg-white/20" />
            <span className="text-[9px] text-white/40 font-mono uppercase tracking-[0.2em]">Scroll to explore</span>
          </div>
        </div>
      </div>

      {/* Call Stack Sidebar */}
      <div className="w-full lg:w-72 flex flex-col gap-4 shrink-0">
        <div className="px-4 py-2 border-b border-white/10">
          <h3 className="text-xs font-mono font-bold text-white/50 uppercase tracking-widest">Call Stack</h3>
        </div>
        
        <div className="flex-1 bg-white/[0.02] rounded-2xl border border-white/10 p-4 overflow-y-auto flex flex-col-reverse gap-2">
          <AnimatePresence mode="popLayout">
            {callStack.length === 0 ? (
              <div className="text-[10px] text-white/20 font-mono italic text-center py-4">
                Stack is empty
              </div>
            ) : (
              callStack.map((call, i) => (
                <motion.div
                  key={`${call}-${i}`}
                  initial={{ opacity: 0, x: 20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  layout
                  className={`p-3 rounded-lg border font-mono text-xs flex items-center justify-between ${
                    i === callStack.length - 1
                      ? 'bg-blue-500/20 border-blue-500/40 text-blue-300 shadow-[0_0_15px_rgba(59,130,246,0.2)]'
                      : 'bg-white/5 border-white/10 text-white/50'
                  }`}
                >
                  <span className="truncate">{call}</span>
                  {i === callStack.length - 1 && (
                    <motion.div
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      className="w-1.5 h-1.5 rounded-full bg-blue-400"
                    />
                  )}
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
        
        <div className="p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10">
          <p className="text-[10px] text-blue-400/60 font-mono leading-relaxed">
            The stack shows active function calls. The top item is the current execution context.
          </p>
        </div>
      </div>
    </div>
  );
};
