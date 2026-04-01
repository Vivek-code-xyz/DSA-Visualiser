import { AlgorithmType, Algorithm as IAlgorithm } from '../types';

export interface Algorithm extends IAlgorithm {}

export interface SubCategory {
  name: string;
  algorithms: Algorithm[];
}

export interface Category {
  name: string;
  subCategories: SubCategory[];
}

export const HIERARCHY: Category[] = [
  {
    name: "Arrays",
    subCategories: [
      {
        name: "Linear Arrays",
        algorithms: [
          { id: 'kadane', name: "Kadane's Algorithm" },
          { id: 'two-sum', name: 'Two Sum' },
          { id: 'dutch-flag', name: 'Dutch National Flag' },
          { id: 'sliding-window-max', name: 'Sliding Window Max' },
          { id: 'prefix-sum', name: 'Prefix Sum' },
        ]
      }
    ]
  },
  {
    name: "Sorting",
    subCategories: [
      {
        name: "Basic Sorting",
        algorithms: [
          { id: 'bubble-sort', name: 'Bubble Sort' },
          { id: 'selection-sort', name: 'Selection Sort' },
          { id: 'insertion-sort', name: 'Insertion Sort' },
        ]
      },
      {
        name: "Advanced Sorting",
        algorithms: [
          { id: 'merge-sort', name: 'Merge Sort' },
          { id: 'quick-sort', name: 'Quick Sort' },
          { id: 'heap-sort', name: 'Heap Sort' },
          { id: 'shell-sort', name: 'Shell Sort' },
        ]
      }
    ]
  },
  {
    name: "Searching",
    subCategories: [
      {
        name: "Search Algorithms",
        algorithms: [
          { id: 'linear-search', name: 'Linear Search' },
          { id: 'binary-search', name: 'Binary Search' },
          { id: 'jump-search', name: 'Jump Search' },
          { id: 'interpolation-search', name: 'Interpolation Search' },
        ]
      }
    ]
  },
  {
    name: "Linked List",
    subCategories: [
      {
        name: "Operations",
        algorithms: [
          { id: 'reverse-ll', name: 'Reverse Linked List' },
          { id: 'middle-ll', name: 'Middle of Linked List' },
        ]
      }
    ]
  },
  {
    name: "Stack/Queue",
    subCategories: [
      {
        name: "Linear Structures",
        algorithms: [
          { id: 'stack-ops', name: 'Stack Operations' },
          { id: 'queue-ops', name: 'Queue Operations' },
        ]
      }
    ]
  },
  {
    name: "Trees",
    subCategories: [
      {
        name: "Binary Trees",
        algorithms: [
          { id: 'inorder', name: 'Inorder Traversal' },
          { id: 'preorder', name: 'Preorder Traversal' },
          { id: 'postorder', name: 'Postorder Traversal' },
          { id: 'level-order', name: 'Level Order Traversal' },
          { id: 'bst-search', name: 'BST Search' },
        ]
      },
      {
        name: "Heaps",
        algorithms: [
          { id: 'max-heapify', name: 'Max Heapify' },
          { id: 'build-max-heap', name: 'Build Max Heap' },
        ]
      }
    ]
  },
  {
    name: "Graphs",
    subCategories: [
      {
        name: "Traversals",
        algorithms: [
          { id: 'bfs', name: 'BFS' },
          { id: 'dfs', name: 'DFS' },
        ]
      },
      {
        name: "Shortest Path & MST",
        algorithms: [
          { id: 'dijkstra', name: "Dijkstra's" },
          { id: 'prims', name: "Prim's MST" },
          { id: 'kruskals', name: "Kruskal's MST" },
        ]
      }
    ]
  },
  {
    name: "DP",
    subCategories: [
      {
        name: "Classic DP",
        algorithms: [
          { id: 'fibonacci-dp', name: 'Fibonacci (DP)' },
          { id: 'knapsack-01', name: '0/1 Knapsack' },
          { id: 'lcs', name: 'Longest Common Subsequence' },
        ]
      }
    ]
  },
  {
    name: "Greedy",
    subCategories: [
      {
        name: "Optimization",
        algorithms: [
          { id: 'fractional-knapsack', name: 'Fractional Knapsack' },
          { id: 'activity-selection', name: 'Activity Selection' },
        ]
      }
    ]
  },
  {
    name: "Recursion",
    subCategories: [
      {
        name: "Recursive Patterns",
        algorithms: [
          { id: 'factorial', name: 'Factorial' },
          { id: 'fibonacci', name: 'Fibonacci' },
          { id: 'tower-of-hanoi', name: 'Tower of Hanoi' },
        ]
      }
    ]
  },
  {
    name: "Strings",
    subCategories: [
      {
        name: "String Algorithms",
        algorithms: [
          { id: 'reverse-string', name: 'Reverse String' },
          { id: 'palindrome-check', name: 'Palindrome Check' },
        ]
      }
    ]
  },
  {
    name: "Matrix",
    subCategories: [
      {
        name: "Matrix Operations",
        algorithms: [
          { id: 'spiral', name: 'Spiral Traversal' },
          { id: 'matrix-bfs', name: 'Matrix BFS' },
          { id: 'matrix-dfs', name: 'Matrix DFS' },
          { id: 'flood-fill', name: 'Flood Fill' },
          { id: 'rotate-matrix', name: 'Rotate Matrix' },
        ]
      }
    ]
  },
  {
    name: "Bit Manipulation",
    subCategories: [
      {
        name: "Bitwise Ops",
        algorithms: [
          { id: 'count-set-bits', name: 'Count Set Bits' },
          { id: 'is-power-of-two', name: 'Is Power of Two' },
        ]
      }
    ]
  }
];

export const getAlgorithmType = (algoId: string): AlgorithmType => {
  if (['linear-search', 'binary-search', 'jump-search', 'interpolation-search'].includes(algoId)) return 'searching';
  if (['kadane', 'two-sum', 'dutch-flag', 'sliding-window-max', 'prefix-sum'].includes(algoId)) return 'array';
  if (['bfs', 'dfs', 'dijkstra', 'prims', 'kruskals'].includes(algoId)) return 'graph';
  if (['inorder', 'preorder', 'postorder', 'level-order', 'bst-search'].includes(algoId)) return 'tree';
  if (['spiral', 'matrix-bfs', 'matrix-dfs', 'flood-fill', 'rotate-matrix'].includes(algoId)) return 'matrix';
  if (['stack-ops', 'queue-ops'].includes(algoId)) return 'stack-queue';
  if (['factorial', 'fibonacci', 'tower-of-hanoi'].includes(algoId)) return 'recursion';
  if (['fibonacci-dp', 'knapsack-01', 'lcs'].includes(algoId)) return 'dp';
  if (['reverse-ll', 'middle-ll'].includes(algoId)) return 'linked-list';
  if (['fractional-knapsack', 'activity-selection'].includes(algoId)) return 'greedy';
  if (['max-heapify', 'build-max-heap'].includes(algoId)) return 'heap';
  if (['count-set-bits', 'is-power-of-two'].includes(algoId)) return 'bit';
  if (['reverse-string', 'palindrome-check'].includes(algoId)) return 'string';
  return 'sorting';
};
