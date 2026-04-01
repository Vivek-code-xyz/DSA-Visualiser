import React from 'react';
import { motion } from 'framer-motion';
import { useVisualizerStore } from '../store/useVisualizerStore';

export const GreedyVisualizer: React.FC = () => {
  const { currentStep, steps, selectedAlgorithm, knapsackData, activityData } = useVisualizerStore();
  
  const currentStepInfo = steps[currentStep];
  const items = currentStepInfo?.items || [];
  const selectedIndices = currentStepInfo?.selectedIndices || [];
  const activeIndex = currentStepInfo?.activeIndex;

  if (!items || items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-white/30 italic">
        Greedy visualization will appear here...
      </div>
    );
  }

  // Calculate max time for activity selection timeline
  const maxTime = Math.max(...activityData.ends, 20);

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
        <div className="w-full max-w-5xl bg-white/[0.02] rounded-[2rem] border border-white/5 p-8 overflow-auto shadow-2xl backdrop-blur-xl">
        {selectedAlgorithm === 'activity-selection' ? (
          <div className="flex flex-col gap-10">
            <div className="relative h-12 w-full border-b border-white/10 flex items-end pb-3">
              {Array.from({ length: maxTime + 1 }).map((_, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-px h-2 bg-white/20" />
                  <span className="text-[9px] font-mono text-white/20">{i}</span>
                </div>
              ))}
              <div className="absolute -bottom-6 left-0 text-[10px] font-black uppercase tracking-[0.4em] text-white/10">Timeline (Time Units)</div>
            </div>

            <div className="flex flex-col gap-4 mt-4">
              {items.map((item: any, idx: number) => {
                const isSelected = selectedIndices.includes(idx);
                const isActive = activeIndex === idx;
                
                return (
                  <div key={idx} className="relative h-12 w-full group">
                    <motion.div
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`absolute h-full rounded-xl border-2 flex items-center justify-center transition-all duration-500 shadow-xl ${isSelected ? 'bg-green-500/20 border-green-500 text-green-400 z-20' : isActive ? 'bg-blue-500/20 border-blue-500 text-blue-400 z-10' : 'bg-white/5 border-white/10 text-white/20'}`}
                      style={{
                        left: `${(item.start / maxTime) * 100}%`,
                        width: `${((item.end - item.start) / maxTime) * 100}%`
                      }}
                    >
                      <span className="text-[10px] font-black uppercase tracking-tighter">Activity {idx + 1}</span>
                      {isSelected && (
                        <div className="absolute -right-2 -top-2 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/40">
                          <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                      )}
                    </motion.div>
                    <div className="absolute -left-16 top-1/2 -translate-y-1/2 text-[10px] font-mono text-white/10 opacity-0 group-hover:opacity-100 transition-opacity">
                      [{item.start}, {item.end}]
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Items List */}
            <div className="flex flex-col gap-3">
              <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 mb-2 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                Available Items
              </h3>
              {items.map((item: any, idx: number) => {
                const isSelected = selectedIndices.includes(idx);
                const isActive = activeIndex === idx;
                
                return (
                  <motion.div
                    key={idx}
                    layout
                    className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-300 shadow-md ${isSelected ? 'bg-green-500/20 border-green-500' : isActive ? 'bg-blue-500/20 border-blue-500' : 'bg-white/5 border-white/10'}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-8 h-8 flex items-center justify-center rounded-lg bg-white/5 text-[10px] font-black ${isSelected ? 'text-green-400' : isActive ? 'text-blue-400' : 'text-white/20'}`}>
                        {idx + 1}
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-black ${isSelected ? 'text-green-400' : isActive ? 'text-blue-400' : 'text-white/70'}`}>
                            V: {item.value}
                          </span>
                          <span className="text-white/10">|</span>
                          <span className={`text-xs font-black ${isSelected ? 'text-green-400' : isActive ? 'text-blue-400' : 'text-white/70'}`}>
                            W: {item.weight}
                          </span>
                        </div>
                        <span className="text-[9px] font-mono text-white/20 uppercase tracking-widest">Ratio: {item.ratio.toFixed(2)}</span>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="px-2 py-0.5 bg-green-500/20 text-green-400 text-[8px] font-black uppercase tracking-widest rounded-full border border-green-500/30 shadow-inner">
                        Selected
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Knapsack Visual */}
            <div className="flex flex-col items-center justify-center gap-6 bg-black/40 rounded-[2rem] border border-white/5 p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(59,130,246,0.05),transparent)] pointer-events-none" />
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 mb-2">Knapsack Status</div>
              
              <div className="relative w-48 h-64 border-4 border-white/10 rounded-b-[3rem] rounded-t-xl flex flex-col-reverse overflow-hidden bg-white/[0.02] shadow-2xl">
                {selectedIndices.map((idx: number) => {
                  const item = items[idx];
                  return (
                    <motion.div
                      key={idx}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: `${(item.weight / knapsackData.capacity) * 100}%`, opacity: 1 }}
                      className="w-full bg-green-500/40 border-t-2 border-green-500/50 flex items-center justify-center relative group"
                    >
                      <span className="text-[10px] font-black text-white/40 group-hover:text-white transition-colors">Item {idx + 1}</span>
                    </motion.div>
                  );
                })}
              </div>
              
              <div className="flex flex-col items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/20">Total Weight</span>
                <div className="text-3xl font-black text-white tracking-tighter">
                  {selectedIndices.reduce((acc: number, idx: number) => acc + items[idx].weight, 0)} / {knapsackData.capacity}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);
};
