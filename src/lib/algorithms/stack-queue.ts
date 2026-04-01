import { Step } from '../../types';

export const stackOps = (ops: { type: 'push' | 'pop', value?: number }[]): Step[] => {
  const steps: Step[] = [];
  const stack: number[] = [];
  ops.forEach(op => {
    if (op.type === 'push') {
      stack.push(op.value!);
      steps.push({ type: 'push', value: op.value });
    } else {
      stack.pop();
      steps.push({ type: 'pop' });
    }
  });
  return steps;
};

export const queueOps = (ops: { type: 'enqueue' | 'dequeue', value?: number }[]): Step[] => {
  const steps: Step[] = [];
  const queue: number[] = [];
  ops.forEach(op => {
    if (op.type === 'enqueue') {
      queue.push(op.value!);
      steps.push({ type: 'enqueue', value: op.value });
    } else {
      queue.shift();
      steps.push({ type: 'dequeue' });
    }
  });
  return steps;
};
