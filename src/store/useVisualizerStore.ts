import { create } from 'zustand';
import { AlgorithmType, Step, GraphData, TreeNode } from '../types';
import { getAlgorithmType } from '../constants/algorithms';

interface VisualizerState {
  algorithmType: AlgorithmType;
  selectedAlgorithm: string;
  isRunning: boolean;
  isPaused: boolean;
  speed: number;
  currentStep: number;
  steps: Step[];
  data: number[];
  matrixData: number[][];
  matrixCols: number;
  graphData: GraphData;
  treeData: TreeNode | undefined;
  targetValue: number;
  stringData: string;
  stringData2: string;
  knapsackData: { weights: number[], values: number[], capacity: number };
  activityData: { starts: number[], ends: number[] };
  stackQueueOps: { type: 'push' | 'pop' | 'enqueue' | 'dequeue', value?: number }[];
  visualizationMode: 'bar' | 'traditional';
  error: string | null;
  isLoopRunning: boolean;
  
  // Actions
  setAlgorithmType: (type: AlgorithmType) => void;
  setSelectedAlgorithm: (id: string) => void;
  setIsRunning: (isRunning: boolean) => void;
  setIsPaused: (isPaused: boolean) => void;
  setIsLoopRunning: (isLoopRunning: boolean) => void;
  setSpeed: (speed: number) => void;
  setCurrentStep: (step: number) => void;
  setSteps: (steps: Step[]) => void;
  setData: (data: number[]) => void;
  setMatrixData: (data: number[][]) => void;
  setMatrixCols: (cols: number) => void;
  setGraphData: (data: GraphData) => void;
  setTreeData: (data: TreeNode | undefined) => void;
  setTargetValue: (val: number) => void;
  setStringData: (data: string) => void;
  setStringData2: (data: string) => void;
  setKnapsackData: (data: { weights: number[], values: number[], capacity: number }) => void;
  setKnapsackCapacity: (capacity: number) => void;
  setActivityData: (data: { starts: number[], ends: number[] }) => void;
  setStackQueueOps: (ops: { type: 'push' | 'pop' | 'enqueue' | 'dequeue', value?: number }[]) => void;
  setVisualizationMode: (mode: 'bar' | 'traditional') => void;
  setError: (error: string | null) => void;
  nextStep: () => void;
  reset: () => void;
  randomizeData: () => void;
  clearData: () => void;
  addDataPoint: (val: any) => void;
}

export const useVisualizerStore = create<VisualizerState>((set) => ({
  algorithmType: 'sorting',
  selectedAlgorithm: 'bubble-sort',
  isRunning: false,
  isPaused: false,
  speed: 50,
  currentStep: -1,
  steps: [],
  data: [45, 23, 89, 12, 56, 34, 78, 9, 67, 21],
  matrixData: [
    [1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10],
    [11, 12, 13, 14, 15],
    [16, 17, 18, 19, 20],
    [21, 22, 23, 24, 25],
  ],
  matrixCols: 5,
  graphData: {
    nodes: [
      { id: 'A', x: 100, y: 100 },
      { id: 'B', x: 300, y: 100 },
      { id: 'C', x: 100, y: 300 },
      { id: 'D', x: 300, y: 300 },
      { id: 'E', x: 200, y: 200 },
    ],
    edges: [
      { source: 'A', target: 'B' },
      { source: 'A', target: 'C' },
      { source: 'B', target: 'D' },
      { source: 'C', target: 'D' },
      { source: 'E', target: 'A' },
      { source: 'E', target: 'D' },
    ],
  },
  treeData: {
    id: '1',
    value: 50,
    left: {
      id: '2',
      value: 30,
      left: { id: '4', value: 20 },
      right: { id: '5', value: 40 },
    },
    right: {
      id: '3',
      value: 70,
      left: { id: '6', value: 60 },
      right: { id: '7', value: 80 },
    },
  },
  targetValue: 34,
  stringData: "HELLO",
  stringData2: "WORLD",
  knapsackData: { weights: [2, 3, 4, 5], values: [3, 4, 5, 6], capacity: 5 },
  activityData: { starts: [1, 3, 0, 5, 8, 5], ends: [2, 4, 6, 7, 9, 9] },
  stackQueueOps: [
    { type: 'push', value: 10 },
    { type: 'push', value: 20 },
    { type: 'pop' },
    { type: 'push', value: 30 }
  ],
  visualizationMode: 'bar',
  error: null,
  isLoopRunning: false,

  setAlgorithmType: (type) => set({ algorithmType: type, currentStep: -1, steps: [], isRunning: false, isPaused: false, isLoopRunning: false, error: null }),
  setSelectedAlgorithm: (id) => {
    set({ 
      selectedAlgorithm: id, 
      algorithmType: getAlgorithmType(id),
      currentStep: -1, 
      steps: [], 
      isRunning: false, 
      isPaused: false,
      isLoopRunning: false,
      error: null
    });
  },
  setIsRunning: (isRunning) => set({ isRunning }),
  setIsPaused: (isPaused) => set({ isPaused }),
  setIsLoopRunning: (isLoopRunning) => set({ isLoopRunning }),
  setSpeed: (speed) => set({ speed }),
  setCurrentStep: (step) => set({ currentStep: step }),
  setSteps: (steps) => set({ steps }),
  setData: (data) => set({ data, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false, error: null }),
  setMatrixData: (data) => set({ matrixData: data, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false, error: null }),
  setMatrixCols: (cols) => set((state) => {
    // Reflow matrix data when columns change
    const flatData = state.matrixData.flat();
    const newMatrix: number[][] = [];
    for (let i = 0; i < flatData.length; i += cols) {
      newMatrix.push(flatData.slice(i, i + cols));
    }
    return { matrixCols: cols, matrixData: newMatrix };
  }),
  setGraphData: (data) => set({ graphData: data, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false, error: null }),
  setTreeData: (data) => set({ treeData: data, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false, error: null }),
  setTargetValue: (val) => set({ targetValue: val, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false, error: null }),
  setStringData: (data) => set({ stringData: data, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false, error: null }),
  setStringData2: (data) => set({ stringData2: data, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false, error: null }),
  setKnapsackData: (data) => set({ knapsackData: data, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false, error: null }),
  setKnapsackCapacity: (capacity) => set((state) => ({ knapsackData: { ...state.knapsackData, capacity }, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false, error: null })),
  setActivityData: (data) => set({ activityData: data, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false, error: null }),
  setStackQueueOps: (ops) => set({ stackQueueOps: ops, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false, error: null }),
  setVisualizationMode: (mode) => set({ visualizationMode: mode }),
  setError: (error) => set({ error }),
  nextStep: () => set((state) => {
    if (state.currentStep < state.steps.length - 1) {
      return { currentStep: state.currentStep + 1 };
    }
    return state;
  }),
  reset: () => set({ currentStep: -1, steps: [], isRunning: false, isPaused: false, isLoopRunning: false, error: null }),
  randomizeData: () => set((state) => {
    switch (state.algorithmType) {
      case 'sorting':
      case 'array':
      case 'heap':
        return { data: Array.from({ length: 10 }, () => Math.floor(Math.random() * 100)) };
      case 'searching':
        const searchData = Array.from({ length: 10 }, () => Math.floor(Math.random() * 100)).sort((a, b) => a - b);
        const targetValue = searchData[Math.floor(Math.random() * searchData.length)];
        return { 
          data: searchData,
          targetValue
        };
      case 'linked-list':
        return { data: Array.from({ length: 6 }, () => Math.floor(Math.random() * 100)) };
      case 'recursion':
        return { targetValue: Math.floor(Math.random() * 10) + 5 };
      case 'stack-queue':
        const ops: any[] = [];
        const isStack = state.selectedAlgorithm === 'stack-ops';
        for (let i = 0; i < 6; i++) {
          if (ops.length > 0 && Math.random() > 0.7) {
            ops.push({ type: isStack ? 'pop' : 'dequeue' });
          } else {
            ops.push({ type: isStack ? 'push' : 'enqueue', value: Math.floor(Math.random() * 100) });
          }
        }
        return { stackQueueOps: ops };
      case 'string':
        const words = ['ALGORITHM', 'VISUALIZER', 'REACT', 'TYPESCRIPT', 'FRONTEND'];
        return { stringData: words[Math.floor(Math.random() * words.length)] };
      case 'bit':
        return { targetValue: Math.floor(Math.random() * 255) };
      case 'matrix':
        return { matrixData: Array.from({ length: 5 }, () => Array.from({ length: 5 }, () => Math.floor(Math.random() * 100))) };
      case 'graph':
        const nodes = ['A', 'B', 'C', 'D', 'E', 'F'].map((id, i) => ({
          id,
          x: 100 + Math.random() * 400,
          y: 100 + Math.random() * 400
        }));
        const edges: any[] = [];
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            if (Math.random() > 0.6) {
              edges.push({ source: nodes[i].id, target: nodes[j].id, weight: Math.floor(Math.random() * 20) + 1 });
            }
          }
        }
        return { graphData: { nodes, edges } };
      case 'tree':
        const generateRandomTree = (depth: number, idPrefix: string): TreeNode | undefined => {
          if (depth <= 0 || Math.random() < 0.2) return undefined;
          return {
            id: idPrefix,
            value: Math.floor(Math.random() * 100),
            left: generateRandomTree(depth - 1, idPrefix + 'L'),
            right: generateRandomTree(depth - 1, idPrefix + 'R'),
          };
        };
        return { treeData: generateRandomTree(3, '1') };
      case 'greedy':
      case 'dp':
        if (state.selectedAlgorithm === 'fractional-knapsack' || state.selectedAlgorithm === 'knapsack-01') {
          return { knapsackData: { weights: Array.from({ length: 4 }, () => Math.floor(Math.random() * 10) + 1), values: Array.from({ length: 4 }, () => Math.floor(Math.random() * 20) + 5), capacity: 15 } };
        } else if (state.selectedAlgorithm === 'activity-selection') {
          const starts = Array.from({ length: 6 }, () => Math.floor(Math.random() * 10));
          const ends = starts.map(s => s + Math.floor(Math.random() * 5) + 1);
          return { activityData: { starts, ends } };
        } else if (state.selectedAlgorithm === 'lcs') {
          const wordsLCS = ['ABCBDAB', 'BDCABA', 'XMJYAUZ', 'MZJAWXU'];
          return { 
            stringData: wordsLCS[Math.floor(Math.random() * wordsLCS.length)],
            stringData2: wordsLCS[Math.floor(Math.random() * wordsLCS.length)]
          };
        } else if (state.selectedAlgorithm === 'fibonacci-dp') {
          return { targetValue: Math.floor(Math.random() * 10) + 5 };
        }
        return state;
      default:
        return state;
    }
  }),
  clearData: () => set((state) => {
    switch (state.algorithmType) {
      case 'sorting':
      case 'searching':
      case 'array':
      case 'heap':
      case 'linked-list':
      case 'recursion':
        return { data: [] };
      case 'stack-queue':
        return { stackQueueOps: [] };
      case 'string':
        return { stringData: '', stringData2: '' };
      case 'bit':
        return { targetValue: 0 };
      case 'matrix':
        return { matrixData: [] };
      case 'graph':
        return { graphData: { nodes: [], edges: [] } };
      case 'tree':
        return { treeData: undefined };
      case 'greedy':
      case 'dp':
        return { 
          knapsackData: { weights: [], values: [], capacity: 10 }, 
          activityData: { starts: [], ends: [] },
          stringData: '',
          stringData2: '',
          targetValue: 0
        };
      default:
        return state;
    }
  }),
  addDataPoint: (val) => set((state) => {
    const { algorithmType, selectedAlgorithm, data, stackQueueOps, graphData, treeData, matrixData, knapsackData, activityData } = state;
    
    switch (algorithmType) {
      case 'sorting':
      case 'array':
      case 'heap':
      case 'linked-list':
        if (typeof val === 'string' && val.includes(',')) {
          const nums = val.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
          if (nums.length > 0) return { data: [...data, ...nums], steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false };
        } else {
          const num = parseInt(val);
          if (!isNaN(num)) return { data: [...data, num], steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false };
        }
        break;
      case 'searching':
        if (typeof val === 'object' && val.type === 'target') {
          const target = parseInt(val.value);
          if (!isNaN(target)) return { targetValue: target, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false };
        } else {
          const num = parseInt(val);
          if (!isNaN(num)) return { data: [...data, num], steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false };
        }
        break;
      case 'recursion':
        const recNum = parseInt(val);
        if (!isNaN(recNum)) return { targetValue: recNum, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false };
        break;
      case 'stack-queue':
        if (val.type === 'pop' || val.type === 'dequeue') {
          return { stackQueueOps: [...stackQueueOps, { type: val.type }], steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false };
        } else {
          const v = parseInt(val.value);
          if (!isNaN(v)) return { stackQueueOps: [...stackQueueOps, { type: val.type, value: v }], steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false };
        }
        break;
      case 'string':
        return { stringData: val, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false };
      case 'graph':
        const { from, to, weight } = val;
        if (from && to) {
          const newNodes = [...graphData.nodes];
          const fromId = from.toUpperCase();
          const toId = to.toUpperCase();
          
          if (!newNodes.find(n => n.id === fromId)) {
            newNodes.push({ 
              id: fromId, 
              x: 100 + Math.random() * 400, 
              y: 100 + Math.random() * 400 
            });
          }
          if (!newNodes.find(n => n.id === toId)) {
            newNodes.push({ 
              id: toId, 
              x: 100 + Math.random() * 400, 
              y: 100 + Math.random() * 400 
            });
          }
          
          // Check if edge already exists
          const edgeExists = graphData.edges.find(e => 
            (e.source === fromId && e.target === toId) || 
            (e.source === toId && e.target === fromId)
          );
          
          if (edgeExists) return state;

          return {
            graphData: {
              nodes: newNodes,
              edges: [...graphData.edges, { source: fromId, target: toId, weight: parseInt(weight) || 1 }]
            },
            steps: [],
            currentStep: -1,
            isRunning: false,
            isPaused: false,
            isLoopRunning: false
          };
        }
        break;
      case 'tree':
        const treeVal = parseInt(val);
        if (!isNaN(treeVal)) {
          const insertIntoTree = (node: any, value: number): any => {
            if (!node) return { id: Date.now().toString(), value, left: null, right: null };
            if (value < node.value) {
              node.left = insertIntoTree(node.left, value);
            } else if (value > node.value) {
              node.right = insertIntoTree(node.right, value);
            }
            // If value already exists, we don't add it (BST property)
            return { ...node };
          };
          return { 
            treeData: insertIntoTree(treeData ? JSON.parse(JSON.stringify(treeData)) : null, treeVal),
            steps: [],
            currentStep: -1,
            isRunning: false,
            isPaused: false,
            isLoopRunning: false
          };
        }
        break;
      case 'bit':
        const bitVal = parseInt(val);
        if (!isNaN(bitVal)) return { targetValue: bitVal, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false };
        break;
      case 'matrix':
        const matrixVal = parseInt(val);
        if (!isNaN(matrixVal)) {
          const newMatrix = [...matrixData.map(row => [...row])];
          if (newMatrix.length === 0) {
            newMatrix.push([matrixVal]);
          } else {
            const lastRow = newMatrix[newMatrix.length - 1];
            if (lastRow.length < state.matrixCols) {
              lastRow.push(matrixVal);
            } else {
              newMatrix.push([matrixVal]);
            }
          }
          return { matrixData: newMatrix, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false };
        }
        break;
      case 'greedy':
      case 'dp':
        if (selectedAlgorithm === 'fractional-knapsack' || selectedAlgorithm === 'knapsack-01') {
          const w = parseInt(val.weight);
          const v = parseInt(val.value);
          if (!isNaN(w) && !isNaN(v)) {
            return {
              knapsackData: {
                ...knapsackData,
                weights: [...knapsackData.weights, w],
                values: [...knapsackData.values, v]
              },
              steps: [],
              currentStep: -1,
              isRunning: false,
              isPaused: false,
              isLoopRunning: false
            };
          }
        } else if (selectedAlgorithm === 'activity-selection') {
          const s = parseInt(val.start);
          const e = parseInt(val.end);
          if (!isNaN(s) && !isNaN(e)) {
            return {
              activityData: {
                starts: [...activityData.starts, s],
                ends: [...activityData.ends, e]
              },
              steps: [],
              currentStep: -1,
              isRunning: false,
              isPaused: false,
              isLoopRunning: false
            };
          }
        } else if (selectedAlgorithm === 'lcs') {
          return { stringData: val.s1, stringData2: val.s2, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false };
        } else if (selectedAlgorithm === 'fibonacci-dp') {
          const fv = parseInt(val);
          if (!isNaN(fv)) return { targetValue: fv, steps: [], currentStep: -1, isRunning: false, isPaused: false, isLoopRunning: false };
        }
        break;
    }
    return state;
  }),
}));
