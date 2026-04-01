import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVisualizerStore } from '../store/useVisualizerStore';

export const ArrayVisualizer: React.FC = () => {
  const { data, currentStep, steps, selectedAlgorithm, visualizationMode, algorithmType, targetValue, stringData } = useVisualizerStore();
  
  // Apply steps to array for visualization (especially for merge sort)
  const displayData = [...data];
  if (selectedAlgorithm === 'binary-search') {
    displayData.sort((a, b) => (a as number) - (b as number));
  }

  // Handle merge sort visualization by applying previous steps
  for (let i = 0; i <= currentStep; i++) {
    const step = steps[i];
    if (!step) continue;
    if (step.data) {
      // If step provides full data, use it
      displayData.splice(0, displayData.length, ...step.data);
    } else if (step.type === 'swap' && step.indices) {
      [displayData[step.indices[0]], displayData[step.indices[1]]] = [displayData[step.indices[1]], displayData[step.indices[0]]];
    } else if (step.type === 'highlight' && step.indices && step.value !== undefined) {
      displayData[step.indices[0]] = step.value;
    }
  }

  const currentStepInfo = steps[currentStep];
  const activeIndices = currentStepInfo?.indices || currentStepInfo?.highlights || [];
  const pointers = currentStepInfo?.pointers || {};

  // For bit manipulation, we might want to show the value from the step
  const bitValue = (algorithmType === 'bit' && currentStepInfo?.data?.[0] !== undefined) 
    ? currentStepInfo.data[0] 
    : targetValue;
  const bitCount = (algorithmType === 'bit' && currentStepInfo?.data?.[1] !== undefined)
    ? currentStepInfo.data[1]
    : null;

  return (
    <div className="flex flex-col items-center gap-6 w-full h-full">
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

      <div className="flex-1 flex flex-col items-center justify-center gap-8 w-full relative">
        <AnimatePresence mode="wait">
          {/* Traditional Blocks / String View */}
          {visualizationMode === 'traditional' || algorithmType === 'string' || algorithmType === 'bit' ? (
            <motion.div
              key="traditional"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-wrap items-center justify-center gap-x-4 gap-y-10 w-full px-4"
            >
              {algorithmType === 'bit' ? (
                <div className="flex flex-col items-center gap-8 w-full">
                  <div className="flex gap-8">
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20">Current N</span>
                      <div className="text-4xl font-mono font-bold text-blue-400 bg-blue-500/5 px-6 py-4 rounded-[1.5rem] border border-blue-500/20 shadow-2xl backdrop-blur-sm">
                        {bitValue}
                      </div>
                    </div>
                    {bitCount !== null && (
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/20">Set Bits Count</span>
                        <div className="text-4xl font-mono font-bold text-emerald-400 bg-emerald-500/5 px-6 py-4 rounded-[1.5rem] border border-emerald-500/20 shadow-2xl backdrop-blur-sm">
                          {bitCount}
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-col items-center gap-4 w-full max-w-2xl p-6 bg-white/[0.02] rounded-[2rem] border border-white/5 shadow-inner">
                    <div className="flex gap-3">
                      {bitValue.toString(2).padStart(8, '0').split('').map((bit, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-2">
                          <span className="text-[8px] font-mono text-white/20 font-bold">2^{7-idx}</span>
                          <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: idx * 0.03 }}
                            className={`w-12 h-16 flex items-center justify-center rounded-lg border-2 font-mono font-bold text-xl shadow-xl transition-all duration-500 ${bit === '1' ? 'bg-blue-500/20 border-blue-500 text-blue-400 shadow-blue-500/20 scale-105' : 'bg-white/5 border-white/10 text-white/10'}`}
                          >
                            {bit}
                          </motion.div>
                          <span className="text-[8px] font-mono text-white/20 font-bold">{Math.pow(2, 7-idx)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="text-[9px] font-black text-white/10 uppercase tracking-[0.6em] mt-4">8-Bit Binary Representation</div>
                  </div>
                </div>
              ) : algorithmType === 'string' ? (
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-8 max-w-4xl p-6 bg-white/[0.02] rounded-[2rem] border border-white/5 shadow-2xl backdrop-blur-xl">
                  {stringData.split(' ').map((word, wordIdx, words) => (
                    <div key={wordIdx} className="flex gap-1 items-center relative group">
                      {word.split('').map((char, charIdx) => {
                        // Calculate global index
                        const globalIdx = words.slice(0, wordIdx).join(' ').length + (wordIdx > 0 ? 1 : 0) + charIdx;
                        const isActive = activeIndices.includes(globalIdx);
                        return (
                          <div key={charIdx} className="relative flex flex-col items-center">
                            <span className="absolute -top-6 text-[8px] font-mono text-white/10 font-bold opacity-0 group-hover:opacity-100 transition-opacity">{globalIdx}</span>
                            <motion.div
                              layout
                              className={`w-14 h-18 flex items-center justify-center rounded-lg border-2 transition-all duration-300 font-mono font-bold text-xl shadow-xl ${isActive ? 'bg-blue-500/20 border-blue-500 text-blue-400 scale-110 z-10 shadow-blue-500/20' : 'bg-white/5 border-white/10 text-white/60'}`}
                            >
                              {char}
                            </motion.div>
                          </div>
                        );
                      })}
                      {wordIdx < words.length - 1 && (
                        <div className="relative flex flex-col items-center ml-2">
                          <span className="absolute -top-6 text-[8px] font-mono text-white/10 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                            {words.slice(0, wordIdx + 1).join(' ').length}
                          </span>
                          <motion.div
                            layout
                            className={`w-14 h-18 flex items-center justify-center rounded-lg border-2 border-dashed border-white/5 bg-white/[0.02] text-white/10 font-mono text-xs transition-all duration-300 ${activeIndices.includes(words.slice(0, wordIdx + 1).join(' ').length) ? 'bg-blue-500/10 border-blue-500/30 text-blue-400/50' : ''}`}
                          >
                            ␣
                          </motion.div>
                          <div className="absolute -bottom-4 text-[7px] font-black uppercase tracking-widest text-white/5">Space</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-8 w-full">
                  {displayData.map((value, idx) => {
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
                      if (currentStepInfo?.type === 'highlight' || currentStepInfo?.type === 'pivot') {
                        bgColor = 'bg-purple-500/20';
                        borderColor = 'border-purple-500';
                        textColor = 'text-purple-400';
                      }
                    }

                    const activePointers = Object.entries(pointers).filter(([_, val]) => val === idx);

                    return (
                      <div key={idx} className="relative flex flex-col items-center group">
                        <div className="absolute -top-6 px-2 py-0.5 bg-white/5 rounded-md border border-white/5 opacity-0 group-hover:opacity-100 transition-all -translate-y-1 group-hover:translate-y-0">
                          <span className="text-[7px] font-mono text-white/30 font-black">IDX {idx}</span>
                        </div>
                        <motion.div
                          layout
                          className={`w-20 h-20 flex items-center justify-center rounded-xl border-2 transition-all duration-200 font-mono font-bold text-2xl shadow-xl ${bgColor} ${borderColor} ${textColor} hover:scale-105 active:scale-95 cursor-default`}
                        >
                          {value}
                        </motion.div>
                        <div className="absolute -bottom-6 flex flex-col items-center gap-1 z-10">
                          {activePointers.map(([name]) => (
                            <motion.span
                              key={name}
                              initial={{ scale: 0, y: 10 }}
                              animate={{ scale: 1, y: 0 }}
                              className="text-[8px] font-mono uppercase tracking-widest text-blue-400 bg-blue-400/10 px-1.5 py-0.5 rounded-full border border-blue-400/20 shadow-sm whitespace-nowrap font-black"
                            >
                              {name}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="bar"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="w-full"
            >
              <div className="flex items-end justify-center gap-2 h-[350px] w-full px-4 pt-4">
                {(() => {
                  const maxVal = Math.max(...displayData.map(v => Number(v) || 0), 1);
                  return displayData.map((value, idx) => {
                    let bgColor = 'bg-white/10';
                    if (activeIndices.includes(idx)) {
                      if (currentStepInfo?.type === 'compare' || currentStepInfo?.type === 'visit') bgColor = 'bg-blue-500';
                      if (currentStepInfo?.type === 'swap' || currentStepInfo?.type === 'found') bgColor = 'bg-green-500';
                      if (currentStepInfo?.type === 'highlight' || currentStepInfo?.type === 'pivot') bgColor = 'bg-purple-500';
                    }
 
                    return (
                      <div key={idx} className="flex flex-col items-center gap-2 flex-1 max-w-[40px] group">
                        <motion.div
                          layout
                          className={`w-full rounded-t-md transition-all duration-300 shadow-xl group-hover:opacity-80 ${bgColor}`}
                          style={{ height: `${Math.max(((value as number) / maxVal) * 300, 4)}px` }}
                        />
                        <span className="text-[10px] font-mono text-white/30 group-hover:text-white/60 transition-colors">{value}</span>
                      </div>
                    );
                  });
                })()}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
