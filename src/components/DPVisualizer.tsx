import React from 'react';
import { motion } from 'framer-motion';
import { useVisualizerStore } from '../store/useVisualizerStore';

export const DPVisualizer: React.FC = () => {
  const { currentStep, steps, selectedAlgorithm } = useVisualizerStore();
  
  const currentStepInfo = steps[currentStep];
  const table = currentStepInfo?.table || [];
  const activeCells = currentStepInfo?.activeCells || [];

  if (!table || table.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-white/30 italic">
        DP table will appear here...
      </div>
    );
  }

  const is1D = !Array.isArray(table[0]);

  return (
    <div className="flex flex-col items-center gap-8 w-full h-full">
      {currentStepInfo?.description && (
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-lg text-blue-400 text-xs font-mono shadow-lg backdrop-blur-sm"
        >
          {currentStepInfo.description}
        </motion.div>
      )}

      <div className="flex-1 flex items-center justify-center w-full">
        <div className="w-full max-w-4xl bg-white/[0.02] rounded-[1.5rem] border border-white/10 p-6 overflow-auto shadow-2xl">
          <div className="flex flex-col items-center gap-3">
            {is1D ? (
              <div className="flex gap-1.5">
                {table.map((val: any, idx: number) => (
                  <motion.div
                    key={idx}
                    layout
                    className={`w-14 h-14 flex items-center justify-center rounded-lg border-2 font-mono font-bold text-xl transition-all duration-300 ${
                      activeCells.some((c: any) => c[0] === idx)
                        ? 'bg-blue-500/20 border-blue-500 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                        : 'bg-white/5 border-white/10 text-white/70'
                    }`}
                  >
                    {val === Infinity ? '∞' : val}
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${table[0].length}, minmax(0, 1fr))` }}>
                {table.map((row: any[], rIdx: number) => (
                  row.map((val: any, cIdx: number) => (
                    <motion.div
                      key={`${rIdx}-${cIdx}`}
                      layout
                      className={`w-16 h-16 flex items-center justify-center rounded-lg border-2 font-mono font-bold text-2xl transition-all duration-300 ${
                        activeCells.some((c: any) => c[0] === rIdx && c[1] === cIdx)
                          ? 'bg-blue-500/20 border-blue-500 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.3)]'
                          : 'bg-white/5 border-white/10 text-white/70'
                      }`}
                    >
                      {val === Infinity ? '∞' : val}
                    </motion.div>
                  ))
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
