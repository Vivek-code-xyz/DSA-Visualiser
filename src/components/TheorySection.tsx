import React from 'react';
import { motion } from 'framer-motion';
import { useVisualizerStore } from '../store/useVisualizerStore';
import { THEORY_DATA } from '../constants/theoryData';
import { LayoutGrid, Info, Code2, Clock, Zap } from 'lucide-react';
import Markdown from 'react-markdown';

interface TheorySectionProps {
  type: 'description' | 'pseudocode';
}

export const TheorySection: React.FC<TheorySectionProps> = ({ type }) => {
  const { selectedAlgorithm } = useVisualizerStore();
  const theory = THEORY_DATA[selectedAlgorithm];

  if (!theory) return null;

  if (type === 'description') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-surface border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col group h-full"
      >
        <div className="px-6 md:px-10 py-4 md:py-6 border-b border-white/5 bg-white/[0.01] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="p-2 md:p-3 bg-blue-600/10 rounded-xl border border-blue-600/20 group-hover:bg-blue-600/20 transition-all duration-500">
              <Info size={18} className="md:size-5 text-blue-500" />
            </div>
            <h3 className="text-[9px] md:text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Description</h3>
          </div>
          <div className="flex gap-4 md:gap-6">
            <div className="flex flex-col items-end">
              <p className="text-[7px] md:text-[8px] uppercase tracking-[0.3em] text-white/10 font-black mb-1">Time</p>
              <div className="flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-1 bg-blue-400/5 rounded-lg border border-blue-400/10">
                <Clock size={8} className="md:size-[10px] text-blue-400/50" />
                <span className="text-[9px] md:text-[10px] font-mono font-bold text-blue-400">{theory.complexity.time}</span>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <p className="text-[7px] md:text-[8px] uppercase tracking-[0.3em] text-white/10 font-black mb-1">Space</p>
              <div className="flex items-center gap-1.5 md:gap-2 px-2 md:px-3 py-1 bg-emerald-400/5 rounded-lg border border-emerald-400/10">
                <Zap size={8} className="md:size-[10px] text-emerald-400/50" />
                <span className="text-[9px] md:text-[10px] font-mono font-bold text-emerald-400">{theory.complexity.space}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="p-6 md:p-10 flex-1 relative">
          <div className="absolute top-10 right-10 opacity-[0.02] pointer-events-none">
            <Info size={100} />
          </div>
          <div className="markdown-body prose prose-invert max-w-none text-white/40 leading-relaxed text-base font-medium">
            <Markdown>{theory.description}</Markdown>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="w-full h-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-surface border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col group h-full"
      >
        <div className="px-6 md:px-10 py-4 md:py-6 border-b border-white/5 bg-white/[0.01] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="p-2 md:p-3 bg-purple-600/10 rounded-xl border border-purple-600/20 group-hover:bg-purple-600/20 transition-all duration-500">
              <Code2 size={18} className="md:size-5 text-purple-500" />
            </div>
            <h3 className="text-[9px] md:text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Pseudocode</h3>
          </div>
        </div>
        <div className="p-6 md:p-10 flex-1 flex flex-col overflow-hidden">
          <div className="bg-background rounded-[1.5rem] md:rounded-[2rem] border border-white/5 font-mono text-sm leading-relaxed overflow-hidden shadow-2xl relative group/code flex-1">
            <div className="flex h-full">
              <div className="py-6 md:py-8 px-4 md:px-5 bg-black/20 border-r border-white/5 text-right select-none shrink-0">
                {theory.pseudocode.split('\n').map((_, i) => (
                  <div key={i} className="text-[8px] md:text-[9px] text-white/10 font-black mb-1">{i + 1}</div>
                ))}
              </div>
              <pre className="p-6 md:p-8 whitespace-pre text-blue-300/70 flex-1 text-[10px] md:text-xs overflow-hidden">
                {theory.pseudocode}
              </pre>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

