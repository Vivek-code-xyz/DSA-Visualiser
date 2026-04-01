import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { useVisualizerStore } from '../store/useVisualizerStore';
import { 
  ChevronRight, 
  LayoutGrid, 
  Code2, 
  BarChart2, 
  Layers, 
  Search, 
  GitBranch, 
  Box, 
  Zap, 
  Cpu, 
  Hash, 
  Type, 
  Grid, 
  Binary,
  X,
  AlertCircle
} from 'lucide-react';
import { cn } from '../utils';
import { HIERARCHY } from '../constants/algorithms';

const getIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case 'arrays': return <BarChart2 size={12} />;
    case 'sorting': return <Layers size={12} />;
    case 'searching': return <Search size={12} />;
    case 'linked list': return <GitBranch size={12} />;
    case 'stack/queue': return <Box size={12} />;
    case 'trees': return <GitBranch size={12} />;
    case 'graphs': return <Zap size={12} />;
    case 'dp': return <Cpu size={12} />;
    case 'greedy': return <Hash size={12} />;
    case 'recursion': return <Code2 size={12} />;
    case 'strings': return <Type size={12} />;
    case 'matrix': return <Grid size={12} />;
    case 'bit manipulation': return <Binary size={12} />;
    default: return <LayoutGrid size={12} />;
  }
};

export const AlgorithmSelector: React.FC<{ onSelect?: () => void }> = ({ onSelect }) => {
  const { algorithm: currentAlgorithmId } = useParams();
  const { isRunning } = useVisualizerStore();
  const [searchTerm, setSearchTerm] = useState('');

  const handleAlgoSelect = () => {
    setSearchTerm('');
    onSelect?.();
  };

  const allAlgorithms = useMemo(() => {
    const algos: { id: string; name: string; category: string; categorySlug: string }[] = [];
    HIERARCHY.forEach(category => {
      const categorySlug = category.name.toLowerCase().replace(/[\s&/]+/g, '-');
      category.subCategories.forEach(sub => {
        sub.algorithms.forEach(algo => {
          algos.push({
            ...algo,
            category: category.name,
            categorySlug
          });
        });
      });
    });
    return algos;
  }, []);

  const searchResults = useMemo(() => {
    if (searchTerm.length < 3) return [];
    return allAlgorithms.filter(algo => 
      algo.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, allAlgorithms]);

  const isSearching = searchTerm.length >= 3;

  return (
    <div className="w-full lg:w-72 h-full flex flex-col bg-surface border-r border-white/5 shrink-0">
      <div className="p-6 md:p-8 border-b border-white/5 space-y-4 md:space-y-6">
        <div className="flex items-center gap-3 md:gap-4">
          <div className="w-9 h-9 md:w-10 md:h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
            <Code2 size={20} className="md:size-[22px] text-white" />
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-bold tracking-tight text-white">Visualizer</h1>
            <p className="text-[9px] md:text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">DSA Engine v1.1</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-white/20 group-focus-within:text-blue-500 transition-colors">
            <Search size={14} />
          </div>
          <input
            type="text"
            placeholder="Search algorithm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/[0.03] border border-white/5 rounded-xl py-2.5 pl-10 pr-10 text-xs text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute inset-y-0 right-3 flex items-center text-white/20 hover:text-white transition-colors"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <AnimatePresence mode="wait">
          {isSearching ? (
            <motion.div
              key="search-results"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between px-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white/20">
                <span>Search Results</span>
                <span className="bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full">{searchResults.length}</span>
              </div>

              {searchResults.length > 0 ? (
                <div className="grid grid-cols-1 gap-1">
                  {searchResults.map((algo) => (
                    <Link
                      key={algo.id}
                      to={`/${algo.categorySlug}/${algo.id}`}
                      onClick={handleAlgoSelect}
                      className={cn(
                        "group relative w-full text-left px-4 py-3 rounded-xl text-xs transition-all duration-200 bg-white/[0.02] hover:bg-white/[0.05] border border-white/5",
                        currentAlgorithmId === algo.id
                          ? "bg-blue-600/10 text-blue-400 font-semibold border-blue-600/20"
                          : "text-white/60 hover:text-white",
                        isRunning && "pointer-events-none opacity-50"
                      )}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="relative z-10">{algo.name}</span>
                        <span className="text-[9px] text-white/20 uppercase tracking-tighter">{algo.category}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-10 text-center space-y-3">
                  <div className="p-3 bg-red-500/5 rounded-2xl border border-red-500/10">
                    <AlertCircle size={24} className="text-red-500/40" />
                  </div>
                  <p className="text-xs text-white/40 font-medium italic">No algo found</p>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="hierarchy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-10"
            >
              {HIERARCHY.map((category) => {
                const categorySlug = category.name.toLowerCase().replace(/[\s&/]+/g, '-');
                return (
                  <div key={category.name} className="space-y-4">
                    <div className="flex items-center gap-3 px-2 text-[10px] font-bold uppercase tracking-[0.15em] text-white/20">
                      <div className="p-1.5 bg-white/5 rounded-md text-white/40">
                        {getIcon(category.name)}
                      </div>
                      <span>{category.name}</span>
                    </div>
                    
                    <div className="space-y-6">
                      {category.subCategories.map((sub) => (
                        <div key={sub.name} className="space-y-2">
                          <div className="flex items-center gap-2 px-2 py-1 text-[10px] font-bold text-white/40 uppercase tracking-wider">
                            {sub.name}
                          </div>
                          <div className="grid grid-cols-1 gap-1 ml-1">
                            {sub.algorithms.map((algo) => (
                              <Link
                                key={algo.id}
                                to={`/${categorySlug}/${algo.id}`}
                                onClick={handleAlgoSelect}
                                className={cn(
                                  "group relative w-full text-left px-4 py-2.5 rounded-xl text-xs transition-all duration-200",
                                  currentAlgorithmId === algo.id
                                    ? "bg-blue-600/10 text-blue-400 font-semibold border border-blue-600/20 shadow-lg shadow-blue-600/5"
                                    : "text-white/40 hover:bg-white/[0.03] hover:text-white/80",
                                  isRunning && "pointer-events-none opacity-50"
                                )}
                              >
                                {currentAlgorithmId === algo.id && (
                                  <motion.div
                                    layoutId="active-indicator"
                                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-blue-500 rounded-r-full"
                                  />
                                )}
                                <span className="relative z-10">{algo.name}</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
