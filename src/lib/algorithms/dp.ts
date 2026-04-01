import { Step } from '../../types';

export const fibonacciDP = (n: number): Step[] => {
  const steps: Step[] = [];
  const f = new Array(n + 1).fill(0);
  f[0] = 0;
  f[1] = 1;
  
  steps.push({ 
    type: 'update', 
    table: [...f], 
    activeCells: [[0], [1]], 
    description: 'Initialize base cases: f[0]=0, f[1]=1' 
  });

  for (let i = 2; i <= n; i++) {
    f[i] = f[i - 1] + f[i - 2];
    steps.push({ 
      type: 'update', 
      table: [...f], 
      activeCells: [[i], [i-1], [i-2]], 
      description: `f[${i}] = f[${i-1}] + f[${i-2}] = ${f[i]}` 
    });
  }
  return steps;
};

export const knapsack01 = (weights: number[], values: number[], capacity: number): Step[] => {
  const steps: Step[] = [];
  const n = weights.length;
  const dp = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0));

  steps.push({ 
    type: 'visit', 
    table: JSON.parse(JSON.stringify(dp)), 
    activeCells: [], 
    description: 'Initialize DP table with 0s' 
  });

  for (let i = 1; i <= n; i++) {
    for (let w = 1; w <= capacity; w++) {
      const activeCells = [[i, w], [i - 1, w]];
      if (weights[i - 1] <= w) {
        activeCells.push([i - 1, w - weights[i - 1]]);
        dp[i][w] = Math.max(values[i - 1] + dp[i - 1][w - weights[i - 1]], dp[i - 1][w]);
      } else {
        dp[i][w] = dp[i - 1][w];
      }
      steps.push({ 
        type: 'update', 
        table: JSON.parse(JSON.stringify(dp)), 
        activeCells, 
        description: `Item ${i} (W:${weights[i-1]}, V:${values[i-1]}) at capacity ${w}: ${dp[i][w]}` 
      });
    }
  }
  return steps;
};

export const lcs = (s1: string, s2: string): Step[] => {
  const steps: Step[] = [];
  const m = s1.length;
  const n = s2.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));

  steps.push({ 
    type: 'visit', 
    table: JSON.parse(JSON.stringify(dp)), 
    activeCells: [], 
    description: 'Initialize DP table for LCS' 
  });

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const activeCells = [[i, j], [i - 1, j], [i, j - 1]];
      if (s1[i - 1] === s2[j - 1]) {
        activeCells.push([i - 1, j - 1]);
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
      steps.push({ 
        type: 'update', 
        table: JSON.parse(JSON.stringify(dp)), 
        activeCells, 
        description: `Comparing ${s1[i-1]} and ${s2[j-1]}: ${dp[i][j]}` 
      });
    }
  }
  return steps;
};
