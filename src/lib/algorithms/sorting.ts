import { Step } from '../../types';

export const bubbleSort = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  const n = [...arr];
  for (let i = 0; i < n.length; i++) {
    for (let j = 0; j < n.length - i - 1; j++) {
      steps.push({ type: 'compare', indices: [j, j + 1] });
      if (n[j] > n[j + 1]) {
        [n[j], n[j + 1]] = [n[j + 1], n[j]];
        steps.push({ type: 'swap', indices: [j, j + 1] });
      }
    }
  }
  return steps;
};

export const mergeSort = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  const n = [...arr];

  const merge = (start: number, mid: number, end: number) => {
    let left = n.slice(start, mid + 1);
    let right = n.slice(mid + 1, end + 1);
    let i = 0, j = 0, k = start;

    while (i < left.length && j < right.length) {
      steps.push({ type: 'compare', indices: [start + i, mid + 1 + j] });
      if (left[i] <= right[j]) {
        n[k] = left[i];
        steps.push({ type: 'highlight', indices: [k], value: left[i] });
        i++;
      } else {
        n[k] = right[j];
        steps.push({ type: 'highlight', indices: [k], value: right[j] });
        j++;
      }
      k++;
    }

    while (i < left.length) {
      n[k] = left[i];
      steps.push({ type: 'highlight', indices: [k], value: left[i] });
      i++;
      k++;
    }
    while (j < right.length) {
      n[k] = right[j];
      steps.push({ type: 'highlight', indices: [k], value: right[j] });
      j++;
      k++;
    }
  };

  const divide = (start: number, end: number) => {
    if (start < end) {
      const mid = Math.floor((start + end) / 2);
      divide(start, mid);
      divide(mid + 1, end);
      merge(start, mid, end);
    }
  };

  divide(0, n.length - 1);
  return steps;
};

export const quickSort = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  const n = [...arr];

  const partition = (low: number, high: number) => {
    const pivot = n[high];
    steps.push({ type: 'pivot', indices: [high] });
    let i = low - 1;

    for (let j = low; j < high; j++) {
      steps.push({ type: 'compare', indices: [j, high] });
      if (n[j] < pivot) {
        i++;
        [n[i], n[j]] = [n[j], n[i]];
        steps.push({ type: 'swap', indices: [i, j] });
      }
    }
    [n[i + 1], n[high]] = [n[high], n[i + 1]];
    steps.push({ type: 'swap', indices: [i + 1, high] });
    return i + 1;
  };

  const sort = (low: number, high: number) => {
    if (low < high) {
      const pi = partition(low, high);
      sort(low, pi - 1);
      sort(pi + 1, high);
    }
  };

  sort(0, n.length - 1);
  return steps;
};

export const heapSort = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  const n = [...arr];
  const size = n.length;

  const heapify = (n: number[], size: number, i: number) => {
    let largest = i;
    let left = 2 * i + 1;
    let right = 2 * i + 2;

    if (left < size) {
      steps.push({ type: 'compare', indices: [left, largest] });
      if (n[left] > n[largest]) largest = left;
    }

    if (right < size) {
      steps.push({ type: 'compare', indices: [right, largest] });
      if (n[right] > n[largest]) largest = right;
    }

    if (largest !== i) {
      [n[i], n[largest]] = [n[largest], n[i]];
      steps.push({ type: 'swap', indices: [i, largest] });
      heapify(n, size, largest);
    }
  };

  for (let i = Math.floor(size / 2) - 1; i >= 0; i--) {
    heapify(n, size, i);
  }

  for (let i = size - 1; i > 0; i--) {
    [n[0], n[i]] = [n[i], n[0]];
    steps.push({ type: 'swap', indices: [0, i] });
    heapify(n, i, 0);
  }

  return steps;
};

export const shellSort = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  const n = [...arr];
  const len = n.length;

  for (let gap = Math.floor(len / 2); gap > 0; gap = Math.floor(gap / 2)) {
    for (let i = gap; i < len; i++) {
      let temp = n[i];
      let j = i;
      steps.push({ type: 'highlight', indices: [i] });
      while (j >= gap && n[j - gap] > temp) {
        steps.push({ type: 'compare', indices: [j - gap, i] });
        n[j] = n[j - gap];
        steps.push({ type: 'highlight', indices: [j], value: n[j] });
        j -= gap;
      }
      n[j] = temp;
      steps.push({ type: 'highlight', indices: [j], value: temp });
    }
  }
  return steps;
};

export const selectionSort = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  const n = [...arr];
  for (let i = 0; i < n.length - 1; i++) {
    let minIdx = i;
    steps.push({ type: 'highlight', indices: [i] });
    for (let j = i + 1; j < n.length; j++) {
      steps.push({ type: 'compare', indices: [minIdx, j] });
      if (n[j] < n[minIdx]) {
        minIdx = j;
      }
    }
    if (minIdx !== i) {
      [n[i], n[minIdx]] = [n[minIdx], n[i]];
      steps.push({ type: 'swap', indices: [i, minIdx] });
    }
  }
  return steps;
};

export const insertionSort = (arr: number[]): Step[] => {
  const steps: Step[] = [];
  const n = [...arr];
  for (let i = 1; i < n.length; i++) {
    let key = n[i];
    let j = i - 1;
    steps.push({ type: 'highlight', indices: [i] });
    while (j >= 0 && n[j] > key) {
      steps.push({ type: 'compare', indices: [j, i] });
      n[j + 1] = n[j];
      steps.push({ type: 'highlight', indices: [j + 1], value: n[j] });
      j = j - 1;
    }
    n[j + 1] = key;
    steps.push({ type: 'highlight', indices: [j + 1], value: key });
  }
  return steps;
};
