import { Step } from '../../types';

interface TreeNode {
  id: string;
  label: string;
  children: TreeNode[];
  isActive?: boolean;
  result?: any;
  isCompleted?: boolean;
}

export const factorial = (n: number): Step[] => {
  const steps: Step[] = [];
  const root: TreeNode = { id: 'root', label: `fact(${n})`, children: [] };
  
  const rec = (num: number, node: TreeNode): number => {
    node.isActive = true;
    steps.push({ 
      type: 'visit', 
      tree: JSON.parse(JSON.stringify(root)), 
      description: `Calling factorial(${num})` 
    });
    
    let res: number;
    if (num <= 1) {
      res = 1;
      node.isActive = false;
      node.isCompleted = true;
      node.result = 1;
      steps.push({ 
        type: 'found', 
        tree: JSON.parse(JSON.stringify(root)), 
        description: `Base case reached: factorial(${num}) = 1` 
      });
    } else {
      const child: TreeNode = { id: `fact(${num-1})-${Math.random()}`, label: `fact(${num-1})`, children: [] };
      node.children.push(child);
      
      steps.push({ 
        type: 'visit', 
        tree: JSON.parse(JSON.stringify(root)), 
        description: `To calculate factorial(${num}), we first need factorial(${num - 1})` 
      });

      const childRes = rec(num - 1, child);
      res = num * childRes;
      
      node.isActive = false;
      node.isCompleted = true;
      node.result = res;
      steps.push({ 
        type: 'highlight', 
        tree: JSON.parse(JSON.stringify(root)), 
        description: `Returning ${num} * factorial(${num - 1}) = ${num} * ${childRes} = ${res}` 
      });
    }
    return res;
  };

  rec(n, root);
  return steps;
};

export const fibonacci = (n: number): Step[] => {
  const steps: Step[] = [];
  const root: TreeNode = { id: 'root', label: `fib(${n})`, children: [] };

  const solve = (num: number, node: TreeNode): number => {
    node.isActive = true;
    steps.push({ 
      type: 'visit', 
      tree: JSON.parse(JSON.stringify(root)), 
      description: `Calling fib(${num})` 
    });

    let res: number;
    if (num <= 1) {
      res = num;
      node.isActive = false;
      node.isCompleted = true;
      node.result = res;
      steps.push({ 
        type: 'found', 
        tree: JSON.parse(JSON.stringify(root)), 
        description: `Base case: fib(${num}) = ${num}` 
      });
    } else {
      const left: TreeNode = { id: `fib(${num-1})-${Math.random()}`, label: `fib(${num-1})`, children: [] };
      node.children.push(left);
      
      steps.push({ 
        type: 'visit', 
        tree: JSON.parse(JSON.stringify(root)), 
        description: `Calculating left branch: fib(${num - 1})` 
      });
      const leftRes = solve(num - 1, left);

      const right: TreeNode = { id: `fib(${num-2})-${Math.random()}`, label: `fib(${num-2})`, children: [] };
      node.children.push(right);
      
      steps.push({ 
        type: 'visit', 
        tree: JSON.parse(JSON.stringify(root)), 
        description: `Calculating right branch: fib(${num - 2})` 
      });
      const rightRes = solve(num - 2, right);

      res = leftRes + rightRes;
      
      node.isActive = false;
      node.isCompleted = true;
      node.result = res;
      steps.push({ 
        type: 'highlight', 
        tree: JSON.parse(JSON.stringify(root)), 
        description: `fib(${num}) = fib(${num-1}) + fib(${num-2}) = ${leftRes} + ${rightRes} = ${res}` 
      });
    }
    return res;
  };

  solve(n, root);
  return steps;
};

export const towerOfHanoi = (n: number, from: string, to: string, aux: string): Step[] => {
  const steps: Step[] = [];
  const root: TreeNode = { id: 'root', label: `hanoi(${n}, ${from}, ${to})`, children: [] };

  const solve = (num: number, f: string, t: string, a: string, node: TreeNode) => {
    node.isActive = true;
    steps.push({ 
      type: 'visit', 
      tree: JSON.parse(JSON.stringify(root)), 
      description: `Solving Hanoi for ${num} disks from ${f} to ${t}` 
    });

    if (num === 1) {
      node.isActive = false;
      node.isCompleted = true;
      node.result = `Move ${f}→${t}`;
      steps.push({ 
        type: 'found', 
        tree: JSON.parse(JSON.stringify(root)), 
        description: `Base case: Move disk 1 from ${f} to ${t}` 
      });
      return;
    }

    const left: TreeNode = { id: `hanoi(${num-1}, ${f}, ${a})-${Math.random()}`, label: `hanoi(${num-1}, ${f}, ${a})`, children: [] };
    node.children.push(left);
    
    steps.push({ 
      type: 'visit', 
      tree: JSON.parse(JSON.stringify(root)), 
      description: `Step 1: Move ${num-1} disks from ${f} to ${a}` 
    });
    solve(num - 1, f, a, t, left);
    
    steps.push({ 
      type: 'visit', 
      tree: JSON.parse(JSON.stringify(root)), 
      description: `Step 2: Move disk ${num} from ${f} to ${t}` 
    });

    const right: TreeNode = { id: `hanoi(${num-1}, ${a}, ${t})-${Math.random()}`, label: `hanoi(${num-1}, ${a}, ${t})`, children: [] };
    node.children.push(right);
    
    steps.push({ 
      type: 'visit', 
      tree: JSON.parse(JSON.stringify(root)), 
      description: `Step 3: Move ${num-1} disks from ${a} to ${t}` 
    });
    solve(num - 1, a, t, f, right);

    node.isActive = false;
    node.isCompleted = true;
    node.result = "Done";
    steps.push({ 
      type: 'highlight', 
      tree: JSON.parse(JSON.stringify(root)), 
      description: `Completed hanoi(${num}, ${f}, ${t})` 
    });
  };

  solve(n, from, to, aux, root);
  return steps;
};
