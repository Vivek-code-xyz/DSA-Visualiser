import { Step, TreeNode } from '../../types';

export const inorderTraversal = (root: TreeNode | undefined): Step[] => {
  const steps: Step[] = [];
  const traverse = (node: TreeNode | undefined) => {
    if (!node) return;
    traverse(node.left);
    steps.push({ 
      type: 'visit', 
      node: node.id, 
      description: `Visiting node ${node.value} (In-order: Left, Root, Right)` 
    });
    traverse(node.right);
  };
  traverse(root);
  return steps;
};

export const preorderTraversal = (root: TreeNode | undefined): Step[] => {
  const steps: Step[] = [];
  const traverse = (node: TreeNode | undefined) => {
    if (!node) return;
    steps.push({ 
      type: 'visit', 
      node: node.id, 
      description: `Visiting node ${node.value} (Pre-order: Root, Left, Right)` 
    });
    traverse(node.left);
    traverse(node.right);
  };
  traverse(root);
  return steps;
};

export const postorderTraversal = (root: TreeNode | undefined): Step[] => {
  const steps: Step[] = [];
  const traverse = (node: TreeNode | undefined) => {
    if (!node) return;
    traverse(node.left);
    traverse(node.right);
    steps.push({ 
      type: 'visit', 
      node: node.id, 
      description: `Visiting node ${node.value} (Post-order: Left, Right, Root)` 
    });
  };
  traverse(root);
  return steps;
};

export const levelOrderTraversal = (root: TreeNode | undefined): Step[] => {
  const steps: Step[] = [];
  if (!root) return steps;
  const queue: TreeNode[] = [root];
  while (queue.length > 0) {
    const node = queue.shift()!;
    steps.push({ 
      type: 'visit', 
      node: node.id, 
      description: `Visiting node ${node.value} from the queue (Level-order)` 
    });
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return steps;
};

export const bstSearch = (root: TreeNode | undefined, target: number): Step[] => {
  const steps: Step[] = [];
  let curr = root;
  while (curr) {
    steps.push({ 
      type: 'visit', 
      node: curr.id, 
      description: `Checking node ${curr.value}. Is it ${target}?` 
    });
    if (curr.value === target) {
      steps.push({ 
        type: 'found', 
        node: curr.id, 
        description: `Found target value ${target} at node ${curr.value}!` 
      });
      return steps;
    }
    if (target < curr.value) {
      steps.push({ 
        type: 'visit', 
        node: curr.id, 
        description: `${target} < ${curr.value}, moving to the left child.` 
      });
      curr = curr.left;
    } else {
      steps.push({ 
        type: 'visit', 
        node: curr.id, 
        description: `${target} > ${curr.value}, moving to the right child.` 
      });
      curr = curr.right;
    }
  }
  steps.push({ 
    type: 'visit', 
    description: `Target value ${target} not found in the tree.` 
  });
  return steps;
};
