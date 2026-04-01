import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVisualizerStore } from '../store/useVisualizerStore';
import { ArrowDown, ArrowUp } from 'lucide-react';

export const StackQueueVisualizer: React.FC = () => {
  const { selectedAlgorithm, currentStep, steps, stackQueueOps } = useVisualizerStore();
  
  const currentStepInfo = steps[currentStep];
  const isStack = selectedAlgorithm === 'stack-ops';
  
  // Reconstruct current state from steps
  const displayData: any[] = [];
  if (currentStep === -1) {
    // Show initial state if not running
    stackQueueOps.forEach(op => {
      if (op.type === 'push' || op.type === 'enqueue') {
        displayData.push(op.value);
      } else if (op.type === 'pop' || op.type === 'dequeue') {
        if (isStack) displayData.pop();
        else displayData.shift();
      }
    });
  } else {
    for (let i = 0; i <= currentStep; i++) {
      const step = steps[i];
      if (step.type === 'push' || step.type === 'enqueue') {
        displayData.push(step.value);
      } else if (step.type === 'pop' || step.type === 'dequeue') {
        if (isStack) displayData.pop();
        else displayData.shift();
      }
    }
  }

  return (
    <div className="flex flex-col items-center gap-8 w-full h-full">
      <div className="flex flex-col items-center gap-2">
        <h3 className="text-lg font-bold text-white/80">
          {isStack ? 'Stack (LIFO)' : 'Queue (FIFO)'} Operations
        </h3>
        <div className="flex gap-1.5 flex-wrap justify-center max-w-xl">
          {stackQueueOps.map((op, i) => (
            <span key={i} className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${
              op.type.includes('pop') || op.type.includes('dequeue') 
                ? 'bg-red-500/10 border-red-500/30 text-red-400' 
                : 'bg-blue-500/10 border-blue-500/30 text-blue-400'
            }`}>
              {op.type} {op.value !== undefined ? `(${op.value})` : ''}
            </span>
          ))}
        </div>
      </div>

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

      <div className="flex-1 flex flex-col items-center justify-center gap-6 w-full">
        {isStack ? (
          <div className="relative flex flex-col-reverse items-center justify-end min-h-[350px] w-64 border-x-4 border-b-4 border-white/10 rounded-b-[2rem] p-4 gap-3 bg-white/[0.02]">
            <AnimatePresence mode="popLayout">
              {displayData.map((value, idx) => (
                <motion.div
                  key={idx}
                  layout
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 100 }}
                  className="w-full h-16 flex items-center justify-center bg-blue-500/20 border-2 border-blue-500/50 rounded-xl text-blue-400 font-mono font-bold text-2xl shadow-xl"
                >
                  {value}
                </motion.div>
              ))}
            </AnimatePresence>
            <div className="absolute -top-12 flex flex-col items-center gap-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/30">Top</span>
              <ArrowDown size={18} className="text-blue-400 animate-bounce" />
            </div>
          </div>
        ) : (
          <div className="relative flex items-center justify-start min-h-[150px] w-full max-w-4xl border-y-4 border-white/10 rounded-[2rem] p-6 gap-4 bg-white/[0.02] overflow-hidden">
            <div className="absolute left-2 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/30">Front</span>
              <ArrowUp size={18} className="text-green-400 rotate-90" />
            </div>
            <AnimatePresence mode="popLayout">
              {displayData.map((value, idx) => (
                <motion.div
                  key={idx}
                  layout
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="w-20 h-20 flex-shrink-0 flex items-center justify-center bg-green-500/20 border-2 border-green-500/50 rounded-xl text-green-400 font-mono font-bold text-2xl shadow-xl"
                >
                  {value}
                </motion.div>
              ))}
            </AnimatePresence>
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1 z-10">
              <span className="text-[10px] font-mono uppercase tracking-widest text-white/30">Rear</span>
              <ArrowUp size={18} className="text-blue-400 -rotate-90" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
