import React from 'react';
import { motion } from 'framer-motion';
import { useVisualizerStore } from '../store/useVisualizerStore';
import { ArrowRight } from 'lucide-react';

export const LinkedListVisualizer: React.FC = () => {
  const { data, currentStep, steps } = useVisualizerStore();
  
  const currentStepInfo = steps[currentStep];
  const activeIndices = currentStepInfo?.indices || [];
  const pointers = currentStepInfo?.pointers || {};

  // Track which nodes have reversed pointers
  const reversedIndices = new Set<number>();
  if (currentStep !== -1) {
    for (let i = 0; i <= currentStep; i++) {
      if (steps[i].type === 'swap') {
        reversedIndices.add(steps[i].indices[0]);
      }
    }
  }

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

      <div className="flex-1 flex items-center justify-center flex-wrap gap-y-16 gap-x-8 w-full px-8">
        {/* Initial NULL for reversed list */}
        <div className="flex flex-col items-center gap-2">
          <div className="w-12 h-12 flex items-center justify-center rounded-lg border-2 border-dashed border-white/10 text-white/10 font-mono text-[10px] uppercase tracking-widest">
            NULL
          </div>
          {reversedIndices.has(0) && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-6 flex items-center">
              <ArrowRight size={16} className="text-green-500 rotate-180" />
            </motion.div>
          )}
        </div>

        {data.map((value, idx) => {
          let bgColor = 'bg-white/5';
          let borderColor = 'border-white/10';
          let textColor = 'text-white/70';

          if (activeIndices.includes(idx)) {
            if (currentStepInfo?.type === 'compare' || currentStepInfo?.type === 'visit') {
              bgColor = 'bg-blue-500/20';
              borderColor = 'border-blue-500';
              textColor = 'text-blue-400';
            }
            if (currentStepInfo?.type === 'swap' || currentStepInfo?.type === 'found') {
              bgColor = 'bg-green-500/20';
              borderColor = 'border-green-500';
              textColor = 'text-green-400';
            }
            if (currentStepInfo?.type === 'highlight' || currentStepInfo?.type === 'current') {
              bgColor = 'bg-purple-500/20';
              borderColor = 'border-purple-500';
              textColor = 'text-purple-400';
            }
          }

          const activePointers = Object.entries(pointers).filter(([_, val]) => val === idx);
          const isReversed = reversedIndices.has(idx);
          const nextIsReversed = reversedIndices.has(idx + 1);

          return (
            <React.Fragment key={idx}>
              <div className="relative flex flex-col items-center gap-2">
                <motion.div
                  layout
                  className={`flex items-center rounded-lg border-2 overflow-hidden shadow-xl transition-all duration-200 ${bgColor} ${borderColor}`}
                >
                  <div className={`w-16 h-16 flex items-center justify-center border-r-2 ${borderColor} font-mono font-bold text-2xl ${textColor}`}>
                    {value}
                  </div>
                  <div className={`w-10 h-16 flex items-center justify-center ${isReversed ? 'bg-green-500/20' : 'bg-white/5'}`}>
                    <div className={`w-2 h-2 rounded-full ${isReversed ? 'bg-green-500' : 'bg-white/20'}`} />
                  </div>
                </motion.div>

                {/* Pointers */}
                <div className="absolute -bottom-10 flex flex-col items-center gap-1 z-10">
                  {activePointers.map(([name]) => (
                    <motion.span
                      key={name}
                      initial={{ scale: 0, y: 10 }}
                      animate={{ scale: 1, y: 0 }}
                      className="text-[9px] font-mono uppercase tracking-widest text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded-full border border-blue-400/20 shadow-md whitespace-nowrap font-black"
                    >
                      {name}
                    </motion.span>
                  ))}
                </div>
              </div>

              {idx < data.length - 1 && (
                <div className="flex items-center justify-center w-8 h-16">
                  {nextIsReversed ? (
                    <motion.div initial={{ rotate: 180 }} animate={{ rotate: 180 }}>
                      <ArrowRight size={20} className="text-green-500" />
                    </motion.div>
                  ) : (
                    <ArrowRight size={20} className={`transition-colors ${isReversed ? 'text-white/5' : 'text-white/20'}`} />
                  )}
                </div>
              )}
              
              {idx === data.length - 1 && (
                <div className="flex items-center justify-center gap-2">
                  {!isReversed && (
                    <>
                      <ArrowRight size={20} className="text-white/20" />
                      <span className="text-[10px] font-mono text-white/20">NULL</span>
                    </>
                  )}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
