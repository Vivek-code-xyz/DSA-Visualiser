import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Trash2, 
  RefreshCw, 
  PlusCircle, 
  X, 
  Edit3, 
  Database, 
  ArrowRight, 
  Hash, 
  Type, 
  Binary, 
  Clock, 
  Weight, 
  Zap,
  ChevronRight,
  Info,
  Layers,
  Search,
  LayoutGrid
} from 'lucide-react';
import { useVisualizerStore } from '../store/useVisualizerStore';
import { AlgorithmType } from '../types';
import { HIERARCHY } from '../constants/algorithms';

export const InputEditor: React.FC = () => {
  const { 
    selectedAlgorithm, 
    data, 
    setData, 
    stringData,
    setStringData,
    stringData2,
    setStringData2,
    matrixData,
    setMatrixData,
    stackQueueOps,
    setStackQueueOps,
    treeData,
    setTreeData,
    graphData,
    setGraphData,
    targetValue,
    setTargetValue,
    knapsackData,
    setKnapsackData,
    setKnapsackCapacity,
    activityData,
    setActivityData,
    isRunning, 
    randomizeData, 
    clearData,
    addDataPoint,
    matrixCols,
    setMatrixCols
  } = useVisualizerStore();
  
  const [stackOpType, setStackOpType] = useState<'push' | 'pop' | 'enqueue' | 'dequeue'>('push');
  const [inputValue, setInputValue] = useState('');
  const [inputWeight, setInputWeight] = useState('');
  const [inputFrom, setInputFrom] = useState('');
  const [inputTo, setInputTo] = useState('');
  const [inputStart, setInputStart] = useState('');
  const [inputEnd, setInputEnd] = useState('');
  const [searchTarget, setSearchTarget] = useState('');

  const scrollRef = useRef<HTMLDivElement>(null);

  const algoInfo = HIERARCHY.flatMap(c => c.subCategories.flatMap(sc => sc.algorithms)).find(a => a.id === selectedAlgorithm);
  const algoType = useVisualizerStore(state => state.algorithmType);

  const handleAdd = () => {
    const setError = useVisualizerStore.getState().setError;
    setError(null);

    // Size Limits
    const MAX_ARRAY_SIZE = 20;
    const MAX_MATRIX_SIZE = 25; // 5x5
    const MAX_GRAPH_EDGES = 15;
    const MAX_TREE_NODES = 15;

    if (algoType === 'array' || algoType === 'sorting' || algoType === 'heap' || algoType === 'linked-list' || algoType === 'searching') {
      if (data.length >= MAX_ARRAY_SIZE && !searchTarget) {
        setError(`Maximum array size of ${MAX_ARRAY_SIZE} reached.`);
        return;
      }
    }

    if (algoType === 'matrix') {
      const currentSize = matrixData.reduce((acc, row) => acc + row.length, 0);
      if (currentSize >= MAX_MATRIX_SIZE) {
        setError(`Maximum matrix size of ${MAX_MATRIX_SIZE} elements reached.`);
        return;
      }
    }

    if (algoType === 'graph') {
      if (graphData.edges.length >= MAX_GRAPH_EDGES) {
        setError(`Maximum graph edges of ${MAX_GRAPH_EDGES} reached.`);
        return;
      }
    }

    if (algoType === 'tree') {
      const nodeCount = getTreeNodes(treeData).length;
      if (nodeCount >= MAX_TREE_NODES) {
        setError(`Maximum tree nodes of ${MAX_TREE_NODES} reached.`);
        return;
      }
    }

    if (algoType === 'array' || algoType === 'sorting' || algoType === 'heap' || algoType === 'linked-list' || algoType === 'recursion') {
      if (inputValue === '') {
        setError("Please enter a numeric value.");
        return;
      }
      addDataPoint(inputValue);
      setInputValue('');
    } else if (algoType === 'searching') {
      if (searchTarget) {
        addDataPoint({ type: 'target', value: searchTarget });
        setSearchTarget('');
      } else {
        if (inputValue === '') {
          setError("Please enter a numeric value.");
          return;
        }
        addDataPoint(inputValue);
        setInputValue('');
      }
    } else if (algoType === 'stack-queue') {
      if (stackOpType === 'pop' || stackOpType === 'dequeue') {
        addDataPoint({ type: stackOpType });
      } else {
        if (inputValue === '') {
          setError("Please enter a numeric value.");
          return;
        }
        addDataPoint({ type: stackOpType, value: inputValue });
        setInputValue('');
      }
    } else if (algoType === 'string') {
      if (inputValue.trim() === '') {
        setError("Please enter a non-empty string.");
        return;
      }
      addDataPoint(inputValue);
      setInputValue('');
    } else if (algoType === 'graph') {
      if (!inputFrom || !inputTo) {
        setError("Please provide both source and destination nodes.");
        return;
      }
      addDataPoint({ from: inputFrom, to: inputTo, weight: inputWeight });
      setInputFrom('');
      setInputTo('');
      setInputWeight('');
    } else if (algoType === 'greedy' || algoType === 'dp') {
      if (selectedAlgorithm === 'fractional-knapsack' || selectedAlgorithm === 'knapsack-01') {
        if (inputWeight === '' || inputValue === '') {
          setError("Please provide both weight and value.");
          return;
        }
        addDataPoint({ weight: inputWeight, value: inputValue });
        setInputWeight('');
        setInputValue('');
      } else if (selectedAlgorithm === 'activity-selection') {
        if (inputStart === '' || inputEnd === '') {
          setError("Please provide both start and end times.");
          return;
        }
        if (parseInt(inputStart) >= parseInt(inputEnd)) {
          setError("Start time must be less than end time.");
          return;
        }
        addDataPoint({ start: inputStart, end: inputEnd });
        setInputStart('');
        setInputEnd('');
      } else if (selectedAlgorithm === 'lcs') {
        if (inputValue.trim() === '' || inputFrom.trim() === '') {
          setError("Please provide two non-empty strings.");
          return;
        }
        addDataPoint({ s1: inputValue, s2: inputFrom });
        setInputValue('');
        setInputFrom('');
      } else if (selectedAlgorithm === 'fibonacci-dp') {
        if (inputValue === '') {
          setError("Please enter a numeric value.");
          return;
        }
        addDataPoint(inputValue);
        setInputValue('');
      } else {
        addDataPoint(inputValue);
        setInputValue('');
      }
    } else if (algoType === 'tree') {
      if (inputValue === '') {
        setError("Please enter a numeric value.");
        return;
      }
      addDataPoint(inputValue);
      setInputValue('');
    } else if (algoType === 'bit') {
      if (inputValue === '') {
        setError("Please enter a numeric value.");
        return;
      }
      const val = parseInt(inputValue);
      if (val < 0 || val > 255) {
        setError("Please enter a value between 0 and 255 for 8-bit visualization.");
        return;
      }
      addDataPoint(inputValue);
      setInputValue('');
    } else if (algoType === 'matrix') {
      if (inputValue === '') {
        setError("Please enter a numeric value.");
        return;
      }
      addDataPoint(inputValue);
      setInputValue('');
    }
  };

  const removeItem = (index: number) => {
    if (algoType === 'array' || algoType === 'sorting' || algoType === 'searching' || algoType === 'heap' || algoType === 'linked-list' || algoType === 'recursion' || algoType === 'dp' || algoType === 'greedy') {
      if (selectedAlgorithm === 'fractional-knapsack' || selectedAlgorithm === 'knapsack-01') {
        const newWeights = [...knapsackData.weights];
        const newValues = [...knapsackData.values];
        newWeights.splice(index, 1);
        newValues.splice(index, 1);
        setKnapsackData({ ...knapsackData, weights: newWeights, values: newValues });
      } else if (selectedAlgorithm === 'activity-selection') {
        const newStarts = [...activityData.starts];
        const newEnds = [...activityData.ends];
        newStarts.splice(index, 1);
        newEnds.splice(index, 1);
        setActivityData({ starts: newStarts, ends: newEnds });
      } else if (selectedAlgorithm === 'lcs') {
        setStringData('');
        setStringData2('');
      } else {
        const newData = [...data];
        newData.splice(index, 1);
        setData(newData);
      }
    } else if (algoType === 'stack-queue') {
      const newData = [...stackQueueOps];
      newData.splice(index, 1);
      setStackQueueOps(newData);
    } else if (algoType === 'graph') {
      const newEdges = [...graphData.edges];
      newEdges.splice(index, 1);
      
      // Also cleanup orphaned nodes if they have no other edges
      const remainingNodes = graphData.nodes.filter(node => 
        newEdges.some(e => e.source === node.id || e.target === node.id)
      );
      
      setGraphData({ nodes: remainingNodes, edges: newEdges });
    } else if (algoType === 'matrix') {
      const flatData = matrixData.flat();
      flatData.splice(index, 1);
      
      const newMatrix: number[][] = [];
      for (let i = 0; i < flatData.length; i += matrixCols) {
        newMatrix.push(flatData.slice(i, i + matrixCols));
      }
      setMatrixData(newMatrix);
    }
  };

  const removeTreeNode = (nodeId: string) => {
    const deleteFromTree = (node: any, id: string): any => {
      if (!node) return null;
      if (node.id === id) {
        // Simple deletion: replace with left child or right child
        if (!node.left) return node.right;
        if (!node.right) return node.left;
        // If both exist, just take right for simplicity in this visualizer
        return node.right;
      }
      node.left = deleteFromTree(node.left, id);
      node.right = deleteFromTree(node.right, id);
      return { ...node };
    };
    const newTree = deleteFromTree(treeData ? JSON.parse(JSON.stringify(treeData)) : null, nodeId);
    setTreeData(newTree || undefined);
  };

  const handleRandomize = () => {
    randomizeData();
  };

  const getTreeNodes = (node: any): any[] => {
    if (!node) return [];
    return [node, ...getTreeNodes(node.left), ...getTreeNodes(node.right)];
  };

  return (
    <div className="w-full h-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-surface border border-white/5 rounded-[3rem] shadow-2xl overflow-hidden relative h-full flex flex-col group"
      >
        {/* Header */}
        <div className="px-10 py-6 border-b border-white/5 flex items-center justify-between bg-white/[0.01] relative z-10 shrink-0">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-600/10 rounded-xl border border-blue-600/20 group-hover:bg-blue-600/20 transition-all duration-500">
              <Database size={20} className="text-blue-500" />
            </div>
            <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.4em]">Data Editor</h3>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              disabled={isRunning}
              onClick={handleRandomize}
              className="flex items-center gap-2 px-3 py-1.5 bg-white/[0.03] hover:bg-white/[0.08] text-white/40 hover:text-white rounded-lg transition-all border border-white/5 disabled:opacity-50 group active:scale-95"
            >
              <RefreshCw size={12} className={`${isRunning ? "animate-spin" : "group-hover:rotate-180 transition-transform duration-700"}`} />
              <span className="text-[8px] font-bold uppercase tracking-wider">Randomize</span>
            </button>
            <button
              disabled={isRunning}
              onClick={clearData}
              className="flex items-center gap-2 px-3 py-1.5 bg-red-500/5 hover:bg-red-500/10 text-red-500/40 hover:text-red-500 rounded-lg transition-all border border-red-500/10 disabled:opacity-50 active:scale-95"
            >
              <Trash2 size={12} />
              <span className="text-[8px] font-bold uppercase tracking-wider">Clear</span>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-10 relative z-10 flex-1 flex flex-col overflow-hidden">
          <div className="flex flex-col gap-6 h-full">
            {/* Presets Section */}
            <div className="flex flex-wrap gap-2">
              {algoType === 'sorting' && (
                <>
                  <button
                    onClick={() => setData([10, 20, 30, 40, 50, 60, 70, 80])}
                    className="px-3 py-1 bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 rounded-lg text-[9px] font-bold uppercase tracking-wider text-green-400 transition-all"
                  >
                    Sorted
                  </button>
                  <button
                    onClick={() => setData([80, 70, 60, 50, 40, 30, 20, 10])}
                    className="px-3 py-1 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-lg text-[9px] font-bold uppercase tracking-wider text-red-400 transition-all"
                  >
                    Reversed
                  </button>
                </>
              )}
              {algoType === 'graph' && (
                <button
                  onClick={() => setGraphData({
                    nodes: [
                      { id: 'A', x: 100, y: 100 }, 
                      { id: 'B', x: 300, y: 100 }, 
                      { id: 'C', x: 100, y: 300 }, 
                      { id: 'D', x: 300, y: 300 }
                    ],
                    edges: [
                      { source: 'A', target: 'B', weight: 5 },
                      { source: 'B', target: 'C', weight: 3 },
                      { source: 'C', target: 'D', weight: 4 },
                      { source: 'D', target: 'A', weight: 2 }
                    ]
                  })}
                  className="px-3 py-1 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 rounded-lg text-[9px] font-bold uppercase tracking-wider text-blue-400 transition-all"
                >
                  Simple Cycle
                </button>
              )}
            </div>

            {/* Data Display Area */}
            <div className="flex-1 p-4 bg-background/40 rounded-[2rem] border border-white/5 relative group shadow-inner">
              <div className="flex flex-wrap gap-2">
                <AnimatePresence mode="popLayout">
                  {algoType === 'string' || selectedAlgorithm === 'lcs' ? (
                    <div className="flex flex-col gap-3 w-full">
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="px-6 py-3 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-400 font-mono text-xl shadow-xl backdrop-blur-sm"
                      >
                        <span className="text-[10px] text-white/20 uppercase tracking-widest block mb-1">String 1</span>
                        "{stringData}"
                      </motion.div>
                      {selectedAlgorithm === 'lcs' && (
                        <motion.div
                          layout
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="px-6 py-3 bg-indigo-500/10 border border-indigo-500/30 rounded-xl text-indigo-400 font-mono text-xl shadow-xl backdrop-blur-sm"
                        >
                          <span className="text-[10px] text-white/20 uppercase tracking-widest block mb-1">String 2</span>
                          "{stringData2}"
                        </motion.div>
                      )}
                    </div>
                  ) : algoType === 'bit' ? (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="px-6 py-3 bg-purple-500/10 border border-purple-500/30 rounded-xl text-purple-400 font-mono text-xl shadow-xl backdrop-blur-sm flex items-center gap-4"
                    >
                      <span className="text-white/40 text-[10px] font-black uppercase tracking-widest">Dec:</span>
                      {targetValue} 
                      <ArrowRight size={16} className="text-white/20" />
                      <span className="text-white/40 text-[10px] font-black uppercase tracking-widest">Bin:</span>
                      0b{(targetValue).toString(2).padStart(8, '0')}
                    </motion.div>
                  ) : algoType === 'tree' ? (
                    getTreeNodes(treeData).map((node, idx) => (
                      <motion.div
                        key={node.id || idx}
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="group relative px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-emerald-400 font-mono font-bold text-lg flex items-center gap-3 shadow-xl hover:bg-emerald-500/20 transition-all backdrop-blur-sm"
                      >
                        {node.value}
                        <button
                          onClick={() => removeTreeNode(node.id)}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded-lg text-red-400 transition-all"
                        >
                          <X size={14} />
                        </button>
                      </motion.div>
                    ))
                  ) : algoType === 'graph' ? (
                    graphData.edges.map((edge, idx) => (
                      <motion.div
                        key={idx}
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="group relative px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white/70 font-mono flex items-center gap-4 hover:border-white/20 transition-all shadow-xl backdrop-blur-sm"
                      >
                        <div className="flex items-center gap-3 text-sm">
                          <span className="text-blue-400 font-black">{edge.source}</span>
                          <ArrowRight size={12} className="text-white/20" />
                          <span className="text-blue-400 font-black">{edge.target}</span>
                          <span className="text-white/10">|</span>
                          <span className="text-amber-400 font-black">w:{edge.weight}</span>
                        </div>
                        <button
                          onClick={() => removeItem(idx)}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded-lg text-red-400 transition-all"
                        >
                          <X size={14} />
                        </button>
                      </motion.div>
                    ))
                  ) : selectedAlgorithm === 'fractional-knapsack' || selectedAlgorithm === 'knapsack-01' ? (
                    knapsackData.weights.map((w, idx) => (
                      <motion.div
                        key={idx}
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="group relative px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white/70 font-mono flex items-center gap-4 hover:border-white/20 transition-all shadow-xl backdrop-blur-sm"
                      >
                        <div className="flex items-center gap-3 text-sm">
                          <span className="text-emerald-400 font-black">v:{knapsackData.values[idx]}</span>
                          <span className="text-white/10">|</span>
                          <span className="text-amber-400 font-black">w:{w}</span>
                        </div>
                        <button
                          onClick={() => removeItem(idx)}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded-lg text-red-400 transition-all"
                        >
                          <X size={14} />
                        </button>
                      </motion.div>
                    ))
                  ) : selectedAlgorithm === 'activity-selection' ? (
                    activityData.starts.map((s, idx) => (
                      <motion.div
                        key={idx}
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="group relative px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white/70 font-mono flex items-center gap-4 hover:border-white/20 transition-all shadow-xl backdrop-blur-sm"
                      >
                        <div className="flex items-center gap-3 text-sm">
                          <span className="text-blue-400 font-black">s:{s}</span>
                          <ArrowRight size={12} className="text-white/20" />
                          <span className="text-blue-400 font-black">e:{activityData.ends[idx]}</span>
                        </div>
                        <button
                          onClick={() => removeItem(idx)}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded-lg text-red-400 transition-all"
                        >
                          <X size={14} />
                        </button>
                      </motion.div>
                    ))
                  ) : algoType === 'matrix' ? (
                    <div className="w-full space-y-6">
                      <div className="flex items-center justify-between px-4">
                        <div className="flex items-center gap-3">
                          <LayoutGrid size={16} className="text-purple-400" />
                          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">Matrix Layout ({matrixCols} columns)</span>
                        </div>
                        <button 
                          onClick={clearData}
                          className="text-[10px] font-black uppercase tracking-widest text-red-400/50 hover:text-red-400 transition-colors"
                        >
                          Clear Matrix
                        </button>
                      </div>
                      
                      <div className="grid gap-2 p-4 bg-background/20 rounded-3xl border border-white/5">
                        {matrixData.map((row, rIdx) => (
                          <div key={rIdx} className="flex gap-2 justify-center">
                            {row.map((val, cIdx) => (
                              <motion.div
                                key={`${rIdx}-${cIdx}`}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="group relative w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white/70 font-mono text-sm hover:border-purple-500/50 transition-all shadow-lg"
                              >
                                {val}
                                <button
                                  onClick={() => removeItem(matrixData.slice(0, rIdx).reduce((acc, r) => acc + r.length, 0) + cIdx)}
                                  className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 p-0.5 bg-red-500 rounded-full text-white transition-all scale-75"
                                >
                                  <X size={10} />
                                </button>
                              </motion.div>
                            ))}
                          </div>
                        ))}
                      </div>

                      <div className="px-4 space-y-4">
                        <div className="flex items-center justify-between">
                          <label className="text-[10px] font-black text-white/30 uppercase tracking-widest">Columns</label>
                          <span className="text-xs font-mono text-purple-400">{matrixCols}</span>
                        </div>
                        <input 
                          type="range" 
                          min="2" 
                          max="8" 
                          value={matrixCols} 
                          onChange={(e) => setMatrixCols(parseInt(e.target.value))}
                          className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-purple-500"
                        />
                        <p className="text-[9px] text-white/20 font-mono italic">Changing columns will reflow existing data.</p>
                      </div>
                    </div>
                  ) : algoType === 'stack-queue' ? (
                    stackQueueOps.map((op, idx) => (
                      <motion.div
                        key={idx}
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="group relative px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white/70 font-mono flex items-center gap-4 hover:border-white/20 transition-all shadow-xl backdrop-blur-sm"
                      >
                        <div className="flex flex-col items-center">
                          <span className="text-[8px] font-black text-white/20 mb-0.5 uppercase tracking-tighter">{op.type}</span>
                          <span className="font-black text-sm">{op.value !== undefined ? op.value : '-'}</span>
                        </div>
                        <button
                          onClick={() => removeItem(idx)}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded-lg text-red-400 transition-all"
                        >
                          <X size={14} />
                        </button>
                      </motion.div>
                    ))
                  ) : Array.isArray(data) && data.length > 0 ? (
                    data.map((item, idx) => (
                      <motion.div
                        key={idx}
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="group relative px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white/70 font-mono flex items-center gap-4 hover:border-white/20 transition-all shadow-xl backdrop-blur-sm"
                      >
                        <div className="flex flex-col items-center">
                          <span className="text-[8px] font-black text-white/20 mb-0.5 uppercase tracking-tighter">idx {idx}</span>
                          <span className="font-black text-sm">{item}</span>
                        </div>
                        <button
                          onClick={() => removeItem(idx)}
                          className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded-lg text-red-400 transition-all"
                        >
                          <X size={14} />
                        </button>
                      </motion.div>
                    ))
                  ) : (
                    <div className="w-full h-24 flex flex-col items-center justify-center text-white/10 italic text-xs gap-2">
                      <Database size={24} className="opacity-20" />
                      <span className="font-bold uppercase tracking-[0.2em]">Workspace is empty. Add some data to begin.</span>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Input Controls */}
        <div className="px-6 md:px-10 py-4 md:py-6 border-t border-white/5 bg-white/[0.01]">
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 items-end">
              {algoType === 'stack-queue' ? (
                <>
                  <div className="flex gap-2">
                    {selectedAlgorithm === 'stack-ops' ? (
                      <>
                        <button
                          onClick={() => setStackOpType('push')}
                          className={`flex-1 py-2 rounded-xl border transition-all font-mono text-[10px] uppercase tracking-widest ${stackOpType === 'push' ? 'bg-blue-500/20 border-blue-500 text-blue-400' : 'bg-white/5 border-white/10 text-white/40'}`}
                        >
                          Push
                        </button>
                        <button
                          onClick={() => setStackOpType('pop')}
                          className={`flex-1 py-2 rounded-xl border transition-all font-mono text-[10px] uppercase tracking-widest ${stackOpType === 'pop' ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-white/5 border-white/10 text-white/40'}`}
                        >
                          Pop
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => setStackOpType('enqueue')}
                          className={`flex-1 py-2 rounded-xl border transition-all font-mono text-[10px] uppercase tracking-widest ${stackOpType === 'enqueue' ? 'bg-blue-500/20 border-blue-500 text-blue-400' : 'bg-white/5 border-white/10 text-white/40'}`}
                        >
                          Enqueue
                        </button>
                        <button
                          onClick={() => setStackOpType('dequeue')}
                          className={`flex-1 py-2 rounded-xl border transition-all font-mono text-[10px] uppercase tracking-widest ${stackOpType === 'dequeue' ? 'bg-red-500/20 border-red-500 text-red-400' : 'bg-white/5 border-white/10 text-white/40'}`}
                        >
                          Dequeue
                        </button>
                      </>
                    )}
                  </div>
                  {(stackOpType === 'push' || stackOpType === 'enqueue') && (
                    <div className="relative">
                      <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                      <input
                        type="number"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                        className="w-full bg-background/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                        placeholder="Value..."
                      />
                    </div>
                  )}
                </>
              ) : algoType === 'graph' ? (
                <>
                  <div className="relative">
                    <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                    <input
                      type="text"
                      value={inputFrom}
                      onChange={(e) => setInputFrom(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                      placeholder="From (A)"
                    />
                  </div>
                  <div className="relative">
                    <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                    <input
                      type="text"
                      value={inputTo}
                      onChange={(e) => setInputTo(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                      placeholder="To (B)"
                    />
                  </div>
                  <div className="relative">
                    <Zap className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                    <input
                      type="number"
                      value={inputWeight}
                      onChange={(e) => setInputWeight(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                      placeholder="Weight"
                    />
                  </div>
                </>
              ) : selectedAlgorithm === 'fractional-knapsack' || selectedAlgorithm === 'knapsack-01' ? (
                <>
                  <div className="relative">
                    <Zap className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                    <input
                      type="number"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                      placeholder="Value"
                    />
                  </div>
                  <div className="relative">
                    <Weight className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                    <input
                      type="number"
                      value={inputWeight}
                      onChange={(e) => setInputWeight(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                      placeholder="Weight"
                    />
                  </div>
                  <div className="relative">
                    <Layers className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                    <input
                      type="number"
                      value={knapsackData.capacity}
                      onChange={(e) => setKnapsackCapacity(parseInt(e.target.value) || 0)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                      placeholder="Capacity"
                    />
                  </div>
                </>
              ) : selectedAlgorithm === 'activity-selection' ? (
                <>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                    <input
                      type="number"
                      value={inputStart}
                      onChange={(e) => setInputStart(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                      placeholder="Start"
                    />
                  </div>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                    <input
                      type="number"
                      value={inputEnd}
                      onChange={(e) => setInputEnd(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                      placeholder="End"
                    />
                  </div>
                </>
              ) : algoType === 'searching' ? (
                <>
                  <div className="relative">
                    <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                    <input
                      type="number"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                      className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                      placeholder="Add to array..."
                    />
                  </div>
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                    <input
                      type="number"
                      value={searchTarget}
                      onChange={(e) => setSearchTarget(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                      className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                      placeholder="Search for..."
                    />
                  </div>
                </>
              ) : selectedAlgorithm === 'lcs' ? (
                <>
                  <div className="relative">
                    <Type className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                      placeholder="String 1"
                    />
                  </div>
                  <div className="relative">
                    <Type className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                    <input
                      type="text"
                      value={inputFrom}
                      onChange={(e) => setInputFrom(e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                      placeholder="String 2"
                    />
                  </div>
                </>
              ) : (
                <div className="relative lg:col-span-2">
                  {algoType === 'string' ? (
                    <Type className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                  ) : (
                    <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={14} />
                  )}
                  <input
                    type={algoType === 'string' ? "text" : "number"}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                    className="w-full bg-black/60 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white text-xs focus:border-blue-500 outline-none transition-all shadow-inner font-mono"
                    placeholder={algoType === 'string' ? "Type string..." : "Enter number (or 1,2,3...)"}
                  />
                </div>
              )}

              <button
                disabled={isRunning}
                onClick={handleAdd}
                className="flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50 active:scale-95 h-[42px]"
              >
                <Plus size={16} />
                <span className="font-bold tracking-wider uppercase text-[10px]">Add</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
