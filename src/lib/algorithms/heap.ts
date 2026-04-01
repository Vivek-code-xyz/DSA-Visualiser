import { Step } from '../../types';

export const maxHeapify = (data: number[], index: number): Step[] => {
  const steps: Step[] = [];
  const arr = [...data];
  const n = arr.length;

  const heapify = (i: number) => {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;

    steps.push({
      data: [...arr],
      highlights: [i, l, r].filter(idx => idx < n),
      description: `Checking node ${i} and its children ${l} and ${r}`,
      type: 'compare'
    });

    if (l < n && arr[l] > arr[largest]) {
      largest = l;
    }

    if (r < n && arr[r] > arr[largest]) {
      largest = r;
    }

    if (largest !== i) {
      const temp = arr[i];
      arr[i] = arr[largest];
      arr[largest] = temp;

      steps.push({
        data: [...arr],
        highlights: [i, largest],
        description: `Swapping ${arr[largest]} with ${arr[i]} to maintain max-heap property`,
        type: 'swap'
      });

      heapify(largest);
    }
  };

  heapify(index);
  return steps;
};

export const buildMaxHeap = (data: number[]): Step[] => {
  const steps: Step[] = [];
  const arr = [...data];
  const n = arr.length;

  const heapify = (size: number, i: number) => {
    let largest = i;
    const l = 2 * i + 1;
    const r = 2 * i + 2;

    if (l < size && arr[l] > arr[largest]) largest = l;
    if (r < size && arr[r] > arr[largest]) largest = r;

    if (largest !== i) {
      const temp = arr[i];
      arr[i] = arr[largest];
      arr[largest] = temp;
      
      steps.push({
        data: [...arr],
        highlights: [i, largest],
        description: `Building Heap: Swapping ${arr[largest]} with ${arr[i]}`,
        type: 'swap'
      });
      
      heapify(size, largest);
    }
  };

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    steps.push({
      data: [...arr],
      highlights: [i],
      description: `Heapifying subtree at index ${i}`,
      type: 'compare'
    });
    heapify(n, i);
  }

  return steps;
};
