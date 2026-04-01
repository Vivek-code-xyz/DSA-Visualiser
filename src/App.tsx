import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useParams, useNavigate, Navigate } from 'react-router-dom';
import { AlgorithmSelector } from './components/AlgorithmSelector';
import { HIERARCHY, getAlgorithmType } from './constants/algorithms';
import { ControlPanel } from './components/ControlPanel';
import { ArrayVisualizer } from './components/ArrayVisualizer';
import { GraphVisualizer } from './components/GraphVisualizer';
import { TreeVisualizer } from './components/TreeVisualizer';
import { MatrixVisualizer } from './components/MatrixVisualizer';
import { LinkedListVisualizer } from './components/LinkedListVisualizer';
import { StackQueueVisualizer } from './components/StackQueueVisualizer';
import { RecursionVisualizer } from './components/RecursionVisualizer';
import { DPVisualizer } from './components/DPVisualizer';
import { GreedyVisualizer } from './components/GreedyVisualizer';
import { TheorySection } from './components/TheorySection';
import { InputEditor } from './components/InputEditor';
import { useVisualizerStore } from './store/useVisualizerStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Github, Layout, AlertCircle, X, Menu } from 'lucide-react';

const VisualizerStage = () => {
  const { category, algorithm } = useParams();
  const { algorithmType, setAlgorithmType, setSelectedAlgorithm, selectedAlgorithm, error, setError } = useVisualizerStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (algorithm) {
      const type = getAlgorithmType(algorithm);
      setAlgorithmType(type);
      setSelectedAlgorithm(algorithm);
    }
  }, [algorithm, setAlgorithmType, setSelectedAlgorithm]);

  // If no algorithm is selected but we are in a category, redirect to the first algorithm of that category
  useEffect(() => {
    if (category && !algorithm) {
      const cat = HIERARCHY.find(c => c.name.toLowerCase().replace(/[\s&/]+/g, '-') === category);
      if (cat && cat.subCategories[0]?.algorithms[0]) {
        navigate(`/${category}/${cat.subCategories[0].algorithms[0].id}`);
      }
    }
  }, [category, algorithm, navigate]);

  return (
    <div className="max-w-7xl mx-auto flex flex-col gap-8 md:gap-10 pb-20 px-4 md:px-6">
      {/* Error Display */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className="fixed top-24 left-1/2 z-[100] flex items-center gap-4 px-6 md:px-8 py-4 bg-red-500/10 border border-red-500/20 rounded-[2rem] backdrop-blur-2xl shadow-2xl shadow-red-500/20 w-[90%] md:min-w-[350px] md:max-w-lg"
          >
            <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center shrink-0">
              <AlertCircle className="text-red-400" size={20} />
            </div>
            <span className="text-sm font-medium text-red-100 flex-1 leading-relaxed">{error}</span>
            <button 
              onClick={() => setError(null)}
              className="p-2 hover:bg-white/10 rounded-full transition-all shrink-0 active:scale-90"
            >
              <X size={18} className="text-red-400" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Box 1: Visualizer (Top) */}
      <div className="w-full bg-surface border border-white/5 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col relative group min-h-[400px] md:min-h-[550px]">
        <div className="px-4 md:px-10 py-3 md:py-6 border-b border-white/5 bg-white/[0.01] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="p-2 md:p-3 bg-blue-600/10 rounded-xl border border-blue-600/20 group-hover:bg-blue-600/20 transition-all duration-500">
              <Layout size={18} className="text-blue-500" />
            </div>
            <h3 className="text-[9px] md:text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Visualizer Stage</h3>
          </div>
        </div>
        <div className="flex-1 relative p-0 md:p-0 flex items-stretch justify-stretch overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent)] pointer-events-none group-hover:opacity-150 transition-opacity duration-1000" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.2))] pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedAlgorithm}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, y: -10 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="w-full h-full flex items-stretch justify-center relative z-10 p-4 md:p-8"
            >
              {(algorithmType === 'sorting' || algorithmType === 'searching' || algorithmType === 'array' || algorithmType === 'heap' || algorithmType === 'bit' || algorithmType === 'string') && <ArrayVisualizer />}
              {algorithmType === 'graph' && <GraphVisualizer />}
              {algorithmType === 'tree' && <TreeVisualizer />}
              {algorithmType === 'matrix' && <MatrixVisualizer />}
              {algorithmType === 'linked-list' && <LinkedListVisualizer />}
              {algorithmType === 'stack-queue' && <StackQueueVisualizer />}
              {algorithmType === 'recursion' && <RecursionVisualizer />}
              {algorithmType === 'dp' && <DPVisualizer />}
              {algorithmType === 'greedy' && <GreedyVisualizer />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Box 2: Data Editor & Pseudocode (Middle) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
        <InputEditor />
        <TheorySection type="pseudocode" />
      </div>

      {/* Box 3: Description (Bottom) */}
      <div className="w-full min-h-[400px] md:min-h-[550px]">
        <TheorySection type="description" />
      </div>
    </div>
  );
};

export default function App() {
  const { selectedAlgorithm } = useVisualizerStore();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="flex h-screen bg-background text-white font-sans selection:bg-blue-500/30 overflow-hidden">
        {/* Sidebar - Desktop */}
        <div className="hidden lg:block">
          <AlgorithmSelector />
        </div>

        {/* Sidebar - Mobile Drawer */}
        <AnimatePresence>
          {isSidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsSidebarOpen(false)}
                className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] lg:hidden"
              />
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 left-0 w-72 z-[120] lg:hidden"
              >
                <AlgorithmSelector onSelect={() => setIsSidebarOpen(false)} />
                <button 
                  onClick={() => setIsSidebarOpen(false)}
                  className="absolute top-6 right-[-48px] p-2 bg-surface border border-white/5 rounded-xl text-white/50 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          {/* Header */}
          <header className="flex items-center justify-between px-4 md:px-6 py-3 md:py-2 border-b border-white/5 bg-surface/50 backdrop-blur-md z-50">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 -ml-2 hover:bg-white/5 rounded-xl transition-colors text-white/50 hover:text-white"
              >
                <Menu size={20} />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse hidden sm:block" />
                <h2 className="text-[10px] sm:text-xs font-semibold text-white/70 uppercase tracking-widest truncate max-w-[150px] sm:max-w-none">
                  {HIERARCHY.flatMap(c => c.subCategories.flatMap(sc => sc.algorithms)).find(a => a.id === selectedAlgorithm)?.name || "Select an Algorithm"}
                </h2>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 hover:bg-white/5 rounded-xl transition-colors text-white/50 hover:text-white">
                <Github size={18} />
              </a>
            </div>
          </header>

          {/* Controls */}
          <div className="shrink-0">
            <ControlPanel />
          </div>

          {/* Workspace */}
          <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-background custom-scrollbar">
            <Routes>
              <Route path="/" element={<Navigate to="/arrays/kadane" replace />} />
              <Route path="/:category">
                <Route index element={<VisualizerStage />} />
                <Route path=":algorithm" element={<VisualizerStage />} />
              </Route>
            </Routes>
          </main>

          {/* Footer */}
          <footer className="px-4 md:px-8 py-3 md:py-2 border-t border-white/5 bg-background flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-tighter">Compare</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-tighter">Swap / Found</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-tighter">Active / Pivot</span>
              </div>
            </div>
            <span className="text-[9px] font-mono text-white/20">DSA Visualizer v1.1.0</span>
          </footer>
        </div>
      </div>
    </BrowserRouter>
  );
}
