import { Step } from '../../types';

export const linearSearch = (arr: number[], target: number): Step[] => {
  const steps: Step[] = [];
  for (let i = 0; i < arr.length; i++) {
    steps.push({ type: 'compare', indices: [i] });
    if (arr[i] === target) {
      steps.push({ type: 'found', indices: [i] });
      return steps;
    }
  }
  return steps;
};

export const binarySearch = (arr: number[], target: number): Step[] => {
  const steps: Step[] = [];
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    steps.push({ type: 'compare', indices: [mid] });

    if (arr[mid] === target) {
      steps.push({ type: 'found', indices: [mid] });
      return steps;
    } else if (arr[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return steps;
};

export const jumpSearch = (arr: number[], target: number): Step[] => {
  const steps: Step[] = [];
  const n = arr.length;
  let step = Math.floor(Math.sqrt(n));
  let prev = 0;

  while (arr[Math.min(step, n) - 1] < target) {
    steps.push({ type: 'compare', indices: [Math.min(step, n) - 1] });
    prev = step;
    step += Math.floor(Math.sqrt(n));
    if (prev >= n) return steps;
  }

  while (arr[prev] < target) {
    steps.push({ type: 'compare', indices: [prev] });
    prev++;
    if (prev === Math.min(step, n)) return steps;
  }

  steps.push({ type: 'compare', indices: [prev] });
  if (arr[prev] === target) {
    steps.push({ type: 'found', indices: [prev] });
  }
  return steps;
};

export const interpolationSearch = (arr: number[], target: number): Step[] => {
  const steps: Step[] = [];
  let low = 0;
  let high = arr.length - 1;

  while (low <= high && target >= arr[low] && target <= arr[high]) {
    if (low === high) {
      steps.push({ type: 'compare', indices: [low] });
      if (arr[low] === target) steps.push({ type: 'found', indices: [low] });
      return steps;
    }

    const pos = low + Math.floor(((target - arr[low]) * (high - low)) / (arr[high] - arr[low]));
    steps.push({ type: 'compare', indices: [pos] });

    if (arr[pos] === target) {
      steps.push({ type: 'found', indices: [pos] });
      return steps;
    }

    if (arr[pos] < target) {
      low = pos + 1;
    } else {
      high = pos - 1;
    }
  }
  return steps;
};
