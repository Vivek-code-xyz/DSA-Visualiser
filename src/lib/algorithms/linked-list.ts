import { Step } from '../../types';

export const reverseLinkedList = (size: number): Step[] => {
  const steps: Step[] = [];
  let prev = -1;
  let curr = 0;
  let next = -1;

  while (curr < size) {
    // Current state before any changes in this iteration
    steps.push({ 
      type: 'visit', 
      indices: [curr], 
      pointers: { prev, curr, next },
      description: `Current node is ${curr}.`
    });

    // next = curr.next
    next = curr + 1;
    steps.push({ 
      type: 'pointer', 
      pointers: { prev, curr, next },
      description: `Store next node: ${next < size ? next : 'NULL'}.`
    });
    
    // curr.next = prev
    // We'll use a special 'reverse' type or just 'swap' to indicate pointer reversal
    steps.push({ 
      type: 'swap', 
      indices: [curr, prev], 
      description: `Reverse pointer: Node ${curr} now points to ${prev === -1 ? 'NULL' : prev}.`
    });
    
    // prev = curr
    prev = curr;
    steps.push({ 
      type: 'pointer', 
      pointers: { prev, curr, next },
      description: `Move prev to current node: ${prev}.`
    });

    // curr = next
    curr = next;
    steps.push({ 
      type: 'pointer', 
      pointers: { prev, curr, next },
      description: `Move curr to next node: ${curr < size ? curr : 'NULL'}.`
    });
  }
  
  steps.push({
    type: 'found',
    indices: [prev],
    description: `Reversal complete. New head is ${prev}.`
  });

  return steps;
};

export const middleOfLinkedList = (n: number): Step[] => {
  const steps: Step[] = [];
  let slow = 0;
  let fast = 0;
  while (fast < n && fast + 1 < n) {
    steps.push({ type: 'pointer', pointers: { slow, fast }, description: `Slow at ${slow}, Fast at ${fast}` });
    slow++;
    fast += 2;
  }
  steps.push({ type: 'found', indices: [slow], description: `Middle element found at index ${slow}` });
  return steps;
};
