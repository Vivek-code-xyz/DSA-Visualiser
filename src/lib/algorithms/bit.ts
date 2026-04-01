import { Step } from '../../types';

export const countSetBits = (n: number): Step[] => {
  const steps: Step[] = [];
  let count = 0;
  let temp = n;

  while (temp > 0) {
    steps.push({
      data: [temp, count],
      highlights: [0],
      description: `Current n: ${temp}, Count: ${count}. Performing n & (n - 1)`,
      type: 'compare'
    });
    
    temp = temp & (temp - 1);
    count++;
    
    steps.push({
      data: [temp, count],
      highlights: [1],
      description: `Count incremented to ${count}. New n: ${temp}`,
      type: 'swap'
    });
  }

  steps.push({
    data: [temp, count],
    highlights: [1],
    description: `Final count of set bits: ${count}`,
    type: 'swap'
  });

  return steps;
};

export const isPowerOfTwo = (n: number): Step[] => {
  const steps: Step[] = [];
  
  steps.push({
    data: [n],
    highlights: [0],
    description: `Checking if ${n} is a power of two using n & (n - 1)`,
    type: 'compare'
  });

  const result = n > 0 && (n & (n - 1)) === 0;

  steps.push({
    data: [n, result ? 1 : 0],
    highlights: [1],
    description: `${n} is ${result ? '' : 'not '}a power of two`,
    type: 'swap'
  });

  return steps;
};
