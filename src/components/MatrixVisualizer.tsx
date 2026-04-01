import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVisualizerStore } from '../store/useVisualizerStore';

export const MatrixVisualizer: React.FC = () => {
  const { matrixData, currentStep, steps } = useVisualizerStore();
  const currentStepInfo = steps[currentStep];
  
  // Compute the current state of the matrix based on steps
  const { currentMatrix, visitedCells, currentCell, highlightedCells } = useMemo(() => {
    // Start with a deep copy of the initial matrix
    const matrix = matrixData.map(row => [...row]);
    const visited = new Set<string>();
    const highlighted = new Set<string>();
    let active: [number, number] | null = null;

    for (let i = 0; i <= currentStep; i++) {
      const step = steps[i];
      if (!step) continue;

      if (step.pos) {
        const [r, c] = step.pos;
        if (step.type === 'visit' || step.type === 'found') {
          visited.add(`${r}-${c}`);
          active = step.pos;
          highlighted.delete(`${r}-${c}`);
        } else if (step.type === 'update' && step.value !== undefined) {
          matrix[r][c] = step.value;
          visited.add(`${r}-${c}`);
          active = step.pos;
          highlighted.delete(`${r}-${c}`);
        } else if (step.type === 'highlight') {
          highlighted.add(`${r}-${c}`);
        }
      }
    }

    return { currentMatrix: matrix, visitedCells: visited, currentCell: active, highlightedCells: highlighted };
  }, [matrixData, currentStep, steps]);

  if (!matrixData || matrixData.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-white/30 italic">
        Matrix data is empty...
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 w-full py-6 mx-auto h-full">
      {currentStepInfo?.description && (
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-6 py-2 bg-purple-500/5 border border-purple-500/20 rounded-xl text-purple-400 text-xs font-mono shadow-xl backdrop-blur-md flex items-center gap-3"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
          {currentStepInfo.description}
        </motion.div>
      )}

      <div className="flex-1 flex items-center justify-center w-full min-h-0">
        <div className="relative p-8 bg-black/40 rounded-[2.5rem] border border-white/5 shadow-[0_0_40px_rgba(0,0,0,0.3)] backdrop-blur-sm overflow-auto max-w-full group">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.03),transparent)] pointer-events-none" />
          
          <div className="flex flex-col gap-2 relative z-10">
            {currentMatrix.map((row, rIdx) => (
              <div key={rIdx} className="flex gap-2">
                {row.map((val, cIdx) => {
                  const isVisited = visitedCells.has(`${rIdx}-${cIdx}`);
                  const isCurrent = currentCell && currentCell[0] === rIdx && currentCell[1] === cIdx;
                  const isHighlighted = highlightedCells.has(`${rIdx}-${cIdx}`);
                  
                  return (
                    <motion.div
                      key={`${rIdx}-${cIdx}`}
                      layout
                      initial={false}
                      animate={{
                        backgroundColor: isCurrent 
                          ? 'rgba(168, 85, 247, 0.25)' 
                          : isHighlighted
                            ? 'rgba(59, 130, 246, 0.15)'
                            : isVisited 
                              ? 'rgba(34, 197, 94, 0.15)' 
                              : 'rgba(255, 255, 255, 0.03)',
                        borderColor: isCurrent 
                          ? '#a855f7' 
                          : isHighlighted
                            ? '#3b82f6'
                            : isVisited 
                              ? '#22c55e' 
                              : 'rgba(255, 255, 255, 0.1)',
                        scale: isCurrent ? 1.05 : 1,
                      }}
                      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                      className={`
                        relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center 
                        rounded-xl border-2 text-2xl font-mono font-black transition-all duration-500
                        hover:border-white/30 hover:bg-white/5 cursor-default group/cell
                      `}
                    >
                      {/* Coordinate Indicator */}
                      <div className="absolute top-1 left-1.5 text-[7px] opacity-20 group-hover/cell:opacity-50 font-mono transition-opacity">
                        {rIdx},{cIdx}
                      </div>

                      <AnimatePresence mode="wait">
                        <motion.span
                          key={val}
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 1.5, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className={isCurrent ? 'text-purple-400' : isHighlighted ? 'text-blue-400' : isVisited ? 'text-green-400' : 'text-white/80'}
                        >
                          {val}
                        </motion.span>
                      </AnimatePresence>

                      {/* Active Glow */}
                      {isCurrent && (
                        <motion.div
                          layoutId="active-cell-glow"
                          className="absolute inset-0 rounded-xl border-2 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                          initial={false}
                          transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 border-t border-white/5 pt-6">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168, 85, 247, 0.5)]" />
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/40">Current</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59, 130, 246, 0.5)]" />
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/40">Queued</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34, 197, 94, 0.5)]" />
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/40">Visited</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/40">Unvisited</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Hint */}
      <div className="flex items-center gap-2 px-4 py-1.5 bg-white/5 rounded-full border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-md">
        <div className="w-1 h-1 rounded-full bg-white/20" />
        <span className="text-[9px] text-white/40 font-mono uppercase tracking-[0.2em]">Scroll to explore matrix</span>
      </div>
    </div>
  );
};
