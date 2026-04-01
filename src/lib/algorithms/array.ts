import { Step } from '../../types';

export const kadane = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  let maxSoFar = -Infinity;
  let maxEndingHere = 0;

  for (let i = 0; i < arr.length; i++) {
    steps.push({ type: 'visit', indices: [i] });
    maxEndingHere += arr[i];
    
    if (maxSoFar < maxEndingHere) {
      maxSoFar = maxEndingHere;
      steps.push({ type: 'highlight', indices: [i], value: maxSoFar });
    }
    
    if (maxEndingHere < 0) {
      maxEndingHere = 0;
      steps.push({ type: 'compare', indices: [i], description: 'Resetting current sum' });
    }
  }
  return steps;
};

export const twoSum = (arr: number[], target: number): Step[] => {
  const steps: Step[] = [];
  const sorted = [...arr].sort((a, b) => a - b);
  let left = 0;
  let right = sorted.length - 1;

  while (left < right) {
    steps.push({ type: 'compare', indices: [left, right], pointers: { left, right } });
    const sum = sorted[left] + sorted[right];
    if (sum === target) {
      steps.push({ type: 'found', indices: [left, right] });
      return steps;
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }
  return steps;
};

export const dutchNationalFlag = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  const n = [...arr];
  let low = 0;
  let mid = 0;
  let high = n.length - 1;

  while (mid <= high) {
    steps.push({ type: 'compare', indices: [mid], pointers: { low, mid, high } });
    if (n[mid] === 0) {
      [n[low], n[mid]] = [n[mid], n[low]];
      steps.push({ type: 'swap', indices: [low, mid] });
      low++;
      mid++;
    } else if (n[mid] === 1) {
      mid++;
    } else {
      [n[mid], n[high]] = [n[high], n[mid]];
      steps.push({ type: 'swap', indices: [mid, high] });
      high--;
    }
  }
  return steps;
};

export const prefixSum = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  const n = arr.length;
  const prefix = new Array(n).fill(0);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += arr[i];
    prefix[i] = sum;
    steps.push({ type: 'update', indices: [i], value: sum });
  }
  return steps;
};

export const slidingWindowMax = (arr: number[], k: number): Step[] => {
  const steps: Step[] = [];
  const n = arr.length;
  if (n === 0) return steps;

  for (let i = 0; i <= n - k; i++) {
    let max = -Infinity;
    const windowIndices = [];
    for (let j = i; j < i + k; j++) {
      windowIndices.push(j);
      steps.push({ type: 'compare', indices: [j] });
      if (arr[j] > max) {
        max = arr[j];
      }
    }
    steps.push({ type: 'highlight', indices: windowIndices, value: max });
  }
  return steps;
};
