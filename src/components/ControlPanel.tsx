import React from 'react';
import { useVisualizerStore } from '../store/useVisualizerStore';
import { Play, Pause, RotateCcw, FastForward, StepForward, StepBack } from 'lucide-react';
import { selectionSort, insertionSort, bubbleSort, mergeSort, quickSort, heapSort, shellSort } from '../lib/algorithms/sorting';
import { linearSearch, binarySearch, jumpSearch, interpolationSearch } from '../lib/algorithms/searching';
import { bfs, dfs, dijkstra, prims, kruskals } from '../lib/algorithms/graph';
import { inorderTraversal, preorderTraversal, postorderTraversal, levelOrderTraversal, bstSearch } from '../lib/algorithms/tree';
import { spiralTraversal, matrixBFS, matrixDFS, floodFill, rotateMatrix } from '../lib/algorithms/matrix';
import { kadane, twoSum, dutchNationalFlag, slidingWindowMax, prefixSum } from '../lib/algorithms/array';
import { fibonacciDP, knapsack01, lcs } from '../lib/algorithms/dp';
import { stackOps, queueOps } from '../lib/algorithms/stack-queue';
import { factorial, fibonacci, towerOfHanoi } from '../lib/algorithms/recursion';
import { reverseLinkedList, middleOfLinkedList } from '../lib/algorithms/linked-list';
import { maxHeapify, buildMaxHeap } from '../lib/algorithms/heap';
import { countSetBits, isPowerOfTwo } from '../lib/algorithms/bit';
import { reverseString, palindromeCheck } from '../lib/algorithms/string';
import { fractionalKnapsack, activitySelection } from '../lib/algorithms/greedy';
import { delay } from '../utils';

export const ControlPanel: React.FC = () => {
  const {
    isRunning,
    isPaused,
    speed,
    selectedAlgorithm,
    algorithmType,
    data,
    matrixData,
    graphData,
    treeData,
    targetValue,
    stringData,
    stringData2,
    knapsackData,
    activityData,
    stackQueueOps,
    currentStep,
    steps,
    visualizationMode,
    setIsRunning,
    setIsPaused,
    setIsLoopRunning,
    setSpeed,
    setSteps,
    setCurrentStep,
    setVisualizationMode,
    nextStep,
    reset,
  } = useVisualizerStore();

  const generateSteps = () => {
    let generatedSteps: any[] = [];

    // Basic Validation
    if (['sorting', 'searching', 'array', 'heap'].includes(algorithmType) && (!data || data.length === 0)) {
      throw new Error("Input data is empty. Please add some numbers to visualize.");
    }

    if (algorithmType === 'searching' && (targetValue === undefined || targetValue === null || isNaN(targetValue))) {
      throw new Error("Target value is missing or invalid. Please provide a number to search for.");
    }

    if (algorithmType === 'graph' && (!graphData || !graphData.nodes || graphData.nodes.length === 0)) {
      throw new Error("Graph is empty. Please add some nodes and edges.");
    }

    if (algorithmType === 'graph' && (selectedAlgorithm === 'bfs' || selectedAlgorithm === 'dfs' || selectedAlgorithm === 'dijkstra')) {
      if (!graphData.nodes.find(n => n.id === 'A')) {
        // If 'A' doesn't exist, use the first node
        if (graphData.nodes.length > 0) {
           // This is handled in the switch case, but let's be explicit if needed
        } else {
          throw new Error("Graph must have at least one node.");
        }
      }
    }

    if (algorithmType === 'tree' && !treeData) {
      throw new Error("Tree is empty. Please add some nodes to the tree.");
    }

    if (algorithmType === 'matrix' && (!matrixData || matrixData.length === 0 || matrixData[0].length === 0)) {
      throw new Error("Matrix is empty or invalid. Please provide a valid grid.");
    }

    if (algorithmType === 'string' && (!stringData || stringData.trim() === '')) {
      throw new Error("String input is empty. Please provide a string to process.");
    }

    if (selectedAlgorithm === 'lcs' && (!stringData2 || stringData2.trim() === '')) {
      throw new Error("Second string input is empty. Please provide two strings for LCS.");
    }

    switch (selectedAlgorithm) {
      case 'bubble-sort': generatedSteps = bubbleSort(data); break;
      case 'selection-sort': generatedSteps = selectionSort(data); break;
      case 'insertion-sort': generatedSteps = insertionSort(data); break;
      case 'merge-sort': generatedSteps = mergeSort(data); break;
      case 'quick-sort': generatedSteps = quickSort(data); break;
      case 'heap-sort': generatedSteps = heapSort(data); break;
      case 'shell-sort': generatedSteps = shellSort(data); break;
      case 'linear-search': generatedSteps = linearSearch(data, targetValue); break;
      case 'binary-search': generatedSteps = binarySearch([...data].sort((a, b) => a - b), targetValue); break;
      case 'jump-search': generatedSteps = jumpSearch([...data].sort((a, b) => a - b), targetValue); break;
      case 'interpolation-search': generatedSteps = interpolationSearch([...data].sort((a, b) => a - b), targetValue); break;
      case 'bfs': generatedSteps = bfs(graphData, graphData.nodes[0]?.id || 'A'); break;
      case 'dfs': generatedSteps = dfs(graphData, graphData.nodes[0]?.id || 'A'); break;
      case 'dijkstra': generatedSteps = dijkstra(graphData, graphData.nodes[0]?.id || 'A'); break;
      case 'prims': generatedSteps = prims(graphData); break;
      case 'kruskals': generatedSteps = kruskals(graphData); break;
      case 'inorder': generatedSteps = inorderTraversal(treeData); break;
      case 'preorder': generatedSteps = preorderTraversal(treeData); break;
      case 'postorder': generatedSteps = postorderTraversal(treeData); break;
      case 'level-order': generatedSteps = levelOrderTraversal(treeData); break;
      case 'bst-search': generatedSteps = bstSearch(treeData, targetValue); break;
      case 'spiral': generatedSteps = spiralTraversal(matrixData); break;
      case 'matrix-bfs': generatedSteps = matrixBFS(matrixData, [0, 0]); break;
      case 'matrix-dfs': generatedSteps = matrixDFS(matrixData, [0, 0]); break;
      case 'flood-fill': {
        const startColor = matrixData[0]?.[0] ?? 0;
        const newColor = startColor === 5 ? 6 : 5;
        generatedSteps = floodFill(matrixData, [0, 0], newColor);
        break;
      }
      case 'rotate-matrix': generatedSteps = rotateMatrix(matrixData); break;
      case 'kadane': generatedSteps = kadane(data); break;
      case 'two-sum': generatedSteps = twoSum(data, targetValue); break;
      case 'dutch-flag': generatedSteps = dutchNationalFlag(data); break;
      case 'sliding-window-max': generatedSteps = slidingWindowMax(data, 3); break;
      case 'prefix-sum': generatedSteps = prefixSum(data); break;
      case 'fibonacci-dp': generatedSteps = fibonacciDP(targetValue); break;
      case 'knapsack-01': generatedSteps = knapsack01(knapsackData.weights, knapsackData.values, knapsackData.capacity); break;
      case 'lcs': generatedSteps = lcs(stringData, stringData2); break;
      case 'stack-ops': {
        generatedSteps = stackOps(stackQueueOps as any);
        break;
      }
      case 'queue-ops': {
        generatedSteps = queueOps(stackQueueOps as any);
        break;
      }
      case 'factorial': generatedSteps = factorial(Math.min(targetValue, 10)); break;
      case 'fibonacci': generatedSteps = fibonacci(Math.min(targetValue, 15)); break;
      case 'tower-of-hanoi': generatedSteps = towerOfHanoi(Math.min(targetValue, 5), 'A', 'C', 'B'); break;
      case 'reverse-ll': generatedSteps = reverseLinkedList(data.length || 5); break;
      case 'middle-ll': generatedSteps = middleOfLinkedList(data.length || 5); break;
      case 'max-heapify': generatedSteps = maxHeapify(data, 0); break;
      case 'build-max-heap': generatedSteps = buildMaxHeap(data); break;
      case 'count-set-bits': generatedSteps = countSetBits(targetValue); break;
      case 'is-power-of-two': generatedSteps = isPowerOfTwo(targetValue); break;
      case 'reverse-string': generatedSteps = reverseString(stringData); break;
      case 'palindrome-check': generatedSteps = palindromeCheck(stringData); break;
      case 'fractional-knapsack': generatedSteps = fractionalKnapsack(knapsackData.weights, knapsackData.values, knapsackData.capacity); break;
      case 'activity-selection': generatedSteps = activitySelection(activityData.starts, activityData.ends); break;
    }
    return generatedSteps;
  };

  const handleStart = async () => {
    if (isRunning && !isPaused) return;

    if (isRunning && isPaused) {
      setIsPaused(false);
      // If the loop is already running, we just need to unpause it
      if (useVisualizerStore.getState().isLoopRunning) {
        return;
      }
    }

    useVisualizerStore.getState().setError(null);

    try {
      let generatedSteps = steps;
      if (steps.length === 0) {
        generatedSteps = generateSteps();
        if (!generatedSteps || generatedSteps.length === 0) {
          useVisualizerStore.getState().setError("No steps generated. Please check your input data.");
          return;
        }
        setSteps(generatedSteps);
      }

      // If we are at the end of the algorithm, reset to start
      if (useVisualizerStore.getState().currentStep >= generatedSteps.length - 1) {
        setCurrentStep(-1);
      }

      setIsRunning(true);
      setIsPaused(false);
      setIsLoopRunning(true);
      
      // Step runner
      for (let i = useVisualizerStore.getState().currentStep + 1; i < generatedSteps.length; i++) {
        // Check if we should stop or pause
        if (!useVisualizerStore.getState().isRunning) break;
        
        while (useVisualizerStore.getState().isPaused) {
          await delay(100);
          if (!useVisualizerStore.getState().isRunning) break;
        }
        
        if (!useVisualizerStore.getState().isRunning) break;
        
        setCurrentStep(i);
        await delay(200 - speed * 2);
      }
      
      setIsRunning(false);
      setIsLoopRunning(false);
    } catch (error: any) {
      console.error("Algorithm Execution Error:", error);
      useVisualizerStore.getState().setError(error.message || "An unexpected error occurred during algorithm execution.");
      setIsRunning(false);
      setIsPaused(false);
      setIsLoopRunning(false);
    }
  };

  const handleStep = () => {
    if (isRunning && !isPaused) {
      setIsPaused(true);
      return;
    }

    useVisualizerStore.getState().setError(null);

    try {
      if (steps.length === 0) {
        const generatedSteps = generateSteps();
        
        if (!generatedSteps || generatedSteps.length === 0) {
          useVisualizerStore.getState().setError("No steps generated. Please check your input data.");
          return;
        }

        setSteps(generatedSteps);
        setIsRunning(true);
        setIsPaused(true);
        setCurrentStep(0);
      } else {
        nextStep();
      }
    } catch (error: any) {
      console.error("Algorithm Step Error:", error);
      useVisualizerStore.getState().setError(error.message || "An unexpected error occurred during algorithm execution.");
      setIsRunning(false);
      setIsPaused(false);
    }
  };

  const handlePause = () => {
    setIsPaused(true);
  };

  const handleReset = () => {
    reset();
  };

  return (
    <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10 px-4 md:px-10 py-4 md:py-5 border-b border-white/5 bg-surface/80 backdrop-blur-xl sticky top-0 z-50">
      <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
        {!isRunning || isPaused ? (
          <button
            onClick={handleStart}
            className="group flex items-center gap-2 px-3 md:px-5 py-2 md:py-2.5 bg-green-600 hover:bg-green-500 text-white rounded-xl transition-all duration-300 shadow-lg shadow-green-600/20 active:scale-95"
          >
            <Play size={14} fill="currentColor" className="md:size-4 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider">Start</span>
          </button>
        ) : (
          <button
            onClick={handlePause}
            className="group flex items-center gap-2 px-3 md:px-5 py-2 md:py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-all duration-300 shadow-lg shadow-purple-600/20 active:scale-95"
          >
            <Pause size={14} fill="currentColor" className="md:size-4 group-hover:scale-110 transition-transform" />
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider">Pause</span>
          </button>
        )}
        <button
          onClick={handleStep}
          className="group flex items-center gap-2 px-3 md:px-5 py-2 md:py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all duration-300 shadow-lg shadow-blue-600/20 active:scale-95"
        >
          <StepForward size={14} className="md:size-4 group-hover:translate-x-0.5 transition-transform" />
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider">Step</span>
        </button>
        <button
          onClick={() => setCurrentStep(Math.max(-1, currentStep - 1))}
          disabled={currentStep < 0}
          className="group flex items-center gap-2 px-3 md:px-5 py-2 md:py-2.5 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white rounded-xl transition-all duration-300 border border-white/5 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <StepBack size={14} className="md:size-4 group-hover:-translate-x-0.5 transition-transform" />
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider">Back</span>
        </button>
        <button
          onClick={handleReset}
          className="group flex items-center gap-2 px-3 md:px-5 py-2 md:py-2.5 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white rounded-xl transition-all duration-300 border border-white/5 active:scale-95"
        >
          <RotateCcw size={14} className="md:size-4 group-hover:rotate-[-45deg] transition-transform" />
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider">Reset</span>
        </button>
      </div>

      <div className="hidden lg:block h-8 w-px bg-white/10" />

      <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 w-full lg:w-auto">
        {['sorting', 'searching', 'array', 'heap'].includes(algorithmType) && (
          <div className="flex items-center bg-white/[0.03] rounded-xl p-1 border border-white/5">
            <button
              onClick={() => setVisualizationMode('bar')}
              className={`px-3 md:px-4 py-1.5 md:py-2 text-[9px] md:text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 ${visualizationMode === 'bar' ? 'bg-white text-black shadow-lg' : 'text-white/30 hover:text-white/60'}`}
            >
              Bars
            </button>
            <button
              onClick={() => setVisualizationMode('traditional')}
              className={`px-3 md:px-4 py-1.5 md:py-2 text-[9px] md:text-[10px] font-bold uppercase tracking-widest rounded-lg transition-all duration-300 ${visualizationMode === 'traditional' ? 'bg-white text-black shadow-lg' : 'text-white/30 hover:text-white/60'}`}
            >
              Array
            </button>
          </div>
        )}

        <div className="flex flex-col gap-2 flex-1 min-w-[120px] max-w-[200px]">
          <div className="flex justify-between text-[9px] font-bold uppercase tracking-[0.2em] text-white/20">
            <span>Speed</span>
            <span className="text-blue-400">{speed}%</span>
          </div>
          <input
            type="range"
            min="1"
            max="100"
            value={speed}
            onChange={(e) => setSpeed(parseInt(e.target.value))}
            className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-400 transition-all"
          />
        </div>

        <div className="flex flex-col gap-1 items-center lg:items-end">
          <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/20">Progress</span>
          <div className="flex items-baseline gap-1">
            <span className="text-base md:text-lg font-mono font-bold text-white leading-none tracking-tighter">
              {currentStep + 1}
            </span>
            <span className="text-[9px] md:text-[10px] font-mono text-white/20 uppercase tracking-tighter">
              / {steps.length || 0}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
