export type AlgorithmType = 
  | 'sorting' 
  | 'searching' 
  | 'array' 
  | 'tree' 
  | 'graph' 
  | 'stack-queue' 
  | 'recursion' 
  | 'dp' 
  | 'linked-list' 
  | 'greedy' 
  | 'heap' 
  | 'bit' 
  | 'string' 
  | 'matrix';

export interface Step {
  type: 'compare' | 'swap' | 'visit' | 'highlight' | 'found' | 'pivot' | 'edge' | 'path' | 'current' | 'push' | 'pop' | 'enqueue' | 'dequeue' | 'update' | 'pointer' | 'backtrack';
  indices?: number[];
  highlights?: number[];
  data?: number[];
  node?: string | number;
  edge?: [string | number, string | number];
  value?: any;
  pos?: [number, number]; 
  pointers?: Record<string, number>;
  description?: string;
  tree?: any;
  table?: any;
  activeCells?: number[][];
  items?: any[];
  selectedIndices?: number[];
  activeIndex?: number;
}

export interface Algorithm {
  id: string;
  name: string;
  type?: AlgorithmType;
  pseudocode?: string;
}

export interface GraphData {
  nodes: { id: string; x: number; y: number }[];
  edges: { source: string; target: string; weight?: number }[];
}

export interface TreeNode {
  value: number;
  left?: TreeNode;
  right?: TreeNode;
  id: string;
}
