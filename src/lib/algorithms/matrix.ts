import { Step } from '../../types';

export const spiralTraversal = (matrix: number[][]): Step[] => {
  const steps: Step[] = [];
  if (matrix.length === 0) return steps;

  let top = 0, bottom = matrix.length - 1;
  let left = 0, right = matrix[0].length - 1;

  while (top <= bottom && left <= right) {
    // Left to Right
    for (let i = left; i <= right; i++) {
      steps.push({ 
        type: 'visit', 
        pos: [top, i],
        description: `Spiral: Moving right along row ${top}, visiting (${top}, ${i})`
      });
    }
    top++;

    // Top to Bottom
    for (let i = top; i <= bottom; i++) {
      steps.push({ 
        type: 'visit', 
        pos: [i, right],
        description: `Spiral: Moving down along column ${right}, visiting (${i}, ${right})`
      });
    }
    right--;

    if (top <= bottom) {
      // Right to Left
      for (let i = right; i >= left; i--) {
        steps.push({ 
          type: 'visit', 
          pos: [bottom, i],
          description: `Spiral: Moving left along row ${bottom}, visiting (${bottom}, ${i})`
        });
      }
      bottom--;
    }

    if (left <= right) {
      // Bottom to Top
      for (let i = bottom; i >= top; i--) {
        steps.push({ 
          type: 'visit', 
          pos: [i, left],
          description: `Spiral: Moving up along column ${left}, visiting (${i}, ${left})`
        });
      }
      left++;
    }
  }
  return steps;
};

export const matrixBFS = (matrix: number[][], start: [number, number]): Step[] => {
  const steps: Step[] = [];
  if (!matrix || matrix.length === 0 || matrix[0].length === 0) return steps;
  
  const rows = matrix.length;
  const cols = matrix[0].length;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const queue: [number, number][] = [start];
  visited[start[0]][start[1]] = true;

  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    steps.push({ 
      type: 'visit', 
      pos: [r, c],
      description: `BFS: Visiting cell (${r}, ${c})`
    });

    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !visited[nr][nc]) {
        visited[nr][nc] = true;
        queue.push([nr, nc]);
        steps.push({ 
          type: 'highlight', 
          pos: [nr, nc],
          description: `Adding neighbor (${nr}, ${nc}) to queue`
        });
      }
    }
  }
  return steps;
};

export const matrixDFS = (matrix: number[][], start: [number, number]): Step[] => {
  const steps: Step[] = [];
  if (!matrix || matrix.length === 0 || matrix[0].length === 0) return steps;

  const rows = matrix.length;
  const cols = matrix[0].length;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));

  const dfs = (r: number, c: number) => {
    if (r < 0 || r >= rows || c < 0 || c >= cols || visited[r][c]) return;

    visited[r][c] = true;
    steps.push({ 
      type: 'visit', 
      pos: [r, c],
      description: `DFS: Visiting cell (${r}, ${c})`
    });

    const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !visited[nr][nc]) {
        steps.push({
          type: 'highlight',
          pos: [nr, nc],
          description: `Exploring neighbor (${nr}, ${nc})`
        });
        dfs(nr, nc);
      }
    }
  };

  dfs(start[0], start[1]);
  return steps;
};

export const floodFill = (matrix: number[][], start: [number, number], newColor: number): Step[] => {
  const steps: Step[] = [];
  if (!matrix || matrix.length === 0 || matrix[0].length === 0) return steps;

  const rows = matrix.length;
  const cols = matrix[0].length;
  const oldColor = matrix[start[0]][start[1]];
  
  if (oldColor === newColor) {
    steps.push({
      type: 'found',
      description: `Start cell already has the target color ${newColor}.`
    });
    return steps;
  }

  const queue: [number, number][] = [start];
  const visited = new Set<string>();
  visited.add(`${start[0]},${start[1]}`);

  const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  const localMatrix = matrix.map(row => [...row]);

  while (queue.length > 0) {
    const [r, c] = queue.shift()!;
    
    steps.push({ 
      type: 'visit', 
      pos: [r, c],
      description: `Checking cell (${r}, ${c}) with color ${oldColor}`
    });
    
    localMatrix[r][c] = newColor;
    steps.push({ 
      type: 'update', 
      pos: [r, c], 
      value: newColor,
      description: `Filling cell (${r}, ${c}) with new color ${newColor}`
    });

    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;
      const key = `${nr},${nc}`;
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && localMatrix[nr][nc] === oldColor && !visited.has(key)) {
        visited.add(key);
        queue.push([nr, nc]);
        steps.push({
          type: 'highlight',
          pos: [nr, nc],
          description: `Queuing neighbor (${nr}, ${nc}) for filling`
        });
      }
    }
  }
  return steps;
};

export const rotateMatrix = (matrix: number[][]): Step[] => {
  const steps: Step[] = [];
  if (!matrix || matrix.length === 0 || matrix[0].length === 0) return steps;
  
  const n = matrix.length;
  const m = matrix[0].length;
  
  if (n !== m) {
    steps.push({
      type: 'found',
      description: "Error: Rotate Matrix algorithm only works on square matrices (N x N)."
    });
    return steps;
  }

  // Transpose
  steps.push({ type: 'found', description: "Step 1: Transpose the matrix (swap matrix[i][j] with matrix[j][i])" });
  const tempMatrix = matrix.map(row => [...row]);
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      steps.push({
        type: 'highlight',
        pos: [i, j],
        description: `Transpose: Swapping (${i}, ${j}) and (${j}, ${i})`
      });
      steps.push({
        type: 'highlight',
        pos: [j, i],
        description: `Transpose: Swapping (${i}, ${j}) and (${j}, ${i})`
      });
      
      const temp = tempMatrix[i][j];
      tempMatrix[i][j] = tempMatrix[j][i];
      tempMatrix[j][i] = temp;
      
      steps.push({ 
        type: 'update', 
        pos: [i, j], 
        value: tempMatrix[i][j], 
        description: `Updated (${i}, ${j}) to ${tempMatrix[i][j]}` 
      });
      steps.push({ 
        type: 'update', 
        pos: [j, i], 
        value: tempMatrix[j][i], 
        description: `Updated (${j}, ${i}) to ${tempMatrix[j][i]}` 
      });
    }
  }

  // Reverse each row
  steps.push({ type: 'found', description: "Step 2: Reverse each row to complete 90° clockwise rotation" });
  for (let i = 0; i < n; i++) {
    let left = 0;
    let right = n - 1;
    while (left < right) {
      steps.push({
        type: 'highlight',
        pos: [i, left],
        description: `Reverse row ${i}: Swapping (${i}, ${left}) and (${i}, ${right})`
      });
      steps.push({
        type: 'highlight',
        pos: [i, right],
        description: `Reverse row ${i}: Swapping (${i}, ${left}) and (${i}, ${right})`
      });
      
      const temp = tempMatrix[i][left];
      tempMatrix[i][left] = tempMatrix[i][right];
      tempMatrix[i][right] = temp;
      
      steps.push({ 
        type: 'update', 
        pos: [i, left], 
        value: tempMatrix[i][left], 
        description: `Updated (${i}, ${left}) to ${tempMatrix[i][left]}` 
      });
      steps.push({ 
        type: 'update', 
        pos: [i, right], 
        value: tempMatrix[i][right], 
        description: `Updated (${i}, ${right}) to ${tempMatrix[i][right]}` 
      });
      
      left++;
      right--;
    }
  }

  return steps;
};
