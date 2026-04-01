import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, FileCode, ChevronRight } from 'lucide-react';
import { useVisualizerStore } from '../store/useVisualizerStore';
import { HIERARCHY } from '../constants/algorithms';
import { THEORY_DATA } from '../constants/theoryData';

export const PseudocodeSection: React.FC = () => {
  const { selectedAlgorithm } = useVisualizerStore();
  
  const algorithm = HIERARCHY
    .flatMap(c => c.subCategories.flatMap(sc => sc.algorithms))
    .find(a => a.id === selectedAlgorithm);

  const theory = THEORY_DATA[selectedAlgorithm as keyof typeof THEORY_DATA];
  const pseudocode = theory?.pseudocode || "// Pseudocode not available for this algorithm.";

  if (!algorithm) return null;

  const highlightCode = (code: string) => {
    const keywords = ['procedure', 'function', 'return', 'if', 'else', 'while', 'for', 'to', 'do', 'then', 'end', 'repeat', 'until', 'break', 'continue', 'in'];
    const types = ['list', 'number', 'value', 'string', 'matrix', 'node', 'root', 'graph', 'boolean', 'int', 'float'];
    
    return code.split('\n').map((line, i) => {
      // Simple regex based highlighting
      let highlightedLine = line
        .replace(/\/\/.*/g, (match) => `<span class="text-[#6a9955]">${match}</span>`) // Comments
        .replace(/\b(\d+)\b/g, '<span class="text-[#b5cea8]">$1</span>'); // Numbers

      keywords.forEach(kw => {
        const regex = new RegExp(`\\b${kw}\\b`, 'g');
        highlightedLine = highlightedLine.replace(regex, `<span class="text-[#569cd6]">${kw}</span>`);
      });

      types.forEach(type => {
        const regex = new RegExp(`\\b${type}\\b`, 'g');
        highlightedLine = highlightedLine.replace(regex, `<span class="text-[#4ec9b0]">${type}</span>`);
      });

      // Highlight function names (word before parenthesis)
      highlightedLine = highlightedLine.replace(/\b(\w+)(?=\()/g, '<span class="text-[#dcdcaa]">$1</span>');

      return (
        <div key={i} className="flex group hover:bg-white/[0.03] px-4">
          <span className="w-10 text-right pr-4 text-white/20 font-mono text-xs select-none pt-1">
            {i + 1}
          </span>
          <span 
            className="flex-1 font-mono text-sm leading-6 text-[#d4d4d4]"
            dangerouslySetInnerHTML={{ __html: highlightedLine }}
          />
        </div>
      );
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#1e1e1e] border border-white/10 rounded-xl overflow-hidden h-full flex flex-col shadow-2xl"
    >
      {/* VS Code Header */}
      <div className="bg-[#252526] flex items-center h-9 border-b border-black/20">
        <div className="flex items-center px-3 h-full bg-[#1e1e1e] border-r border-black/20 gap-2 min-w-[120px]">
          <FileCode size={14} className="text-blue-400" />
          <span className="text-[11px] text-white/80 font-medium truncate">
            {algorithm.name.toLowerCase().replace(/\s+/g, '_')}.algo
          </span>
        </div>
        <div className="flex-1 h-full bg-[#2d2d2d]/30" />
      </div>

      {/* Breadcrumbs */}
      <div className="px-4 py-1.5 bg-[#1e1e1e] border-b border-black/10 flex items-center gap-1.5 text-[11px] text-white/40">
        <Terminal size={12} />
        <span>algorithms</span>
        <ChevronRight size={10} />
        <span className="text-white/60">{algorithm.name.toLowerCase().replace(/\s+/g, '-')}</span>
      </div>
      
      {/* Code Area */}
      <div className="flex-1 overflow-auto py-4 custom-scrollbar">
        <div className="min-w-max">
          {highlightCode(pseudocode)}
        </div>
      </div>

      {/* Footer / Status Bar */}
      <div className="bg-[#007acc] h-6 flex items-center px-3 justify-between text-[10px] text-white font-medium">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Terminal size={10} />
            <span>Pseudocode</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span>UTF-8</span>
          <span>Algorithm Visualizer</span>
        </div>
      </div>
    </motion.div>
  );
};
