import { Step } from '../../types';

export const fractionalKnapsack = (weights: number[], values: number[], capacity: number): Step[] => {
  const steps: Step[] = [];
  const items = weights.map((w, i) => ({
    weight: w,
    value: values[i],
    ratio: values[i] / w,
    index: i,
    fraction: 0
  }));

  // Sort by ratio descending
  const sortedItems = [...items].sort((a, b) => b.ratio - a.ratio);

  let currentWeight = 0;
  let totalValue = 0;
  const selectedIndices: number[] = [];

  steps.push({
    items: sortedItems.map(item => ({ ...item })),
    selectedIndices: [],
    activeIndex: -1,
    description: 'Sort items by value/weight ratio',
    type: 'visit'
  });

  for (let i = 0; i < sortedItems.length; i++) {
    const item = sortedItems[i];
    steps.push({
      items: sortedItems.map(it => ({ ...it })),
      selectedIndices: [...selectedIndices],
      activeIndex: i,
      description: `Considering item ${item.index} (Ratio: ${item.ratio.toFixed(2)})`,
      type: 'compare'
    });

    if (currentWeight + item.weight <= capacity) {
      currentWeight += item.weight;
      totalValue += item.value;
      item.fraction = 1;
      selectedIndices.push(i);
      
      steps.push({
        items: sortedItems.map(it => ({ ...it })),
        selectedIndices: [...selectedIndices],
        activeIndex: i,
        description: `Added full item ${item.index}. Total value: ${totalValue.toFixed(2)}`,
        type: 'update'
      });
    } else {
      const remaining = capacity - currentWeight;
      const fraction = remaining / item.weight;
      totalValue += item.value * fraction;
      currentWeight += remaining;
      item.fraction = fraction;
      selectedIndices.push(i);

      steps.push({
        items: sortedItems.map(it => ({ ...it })),
        selectedIndices: [...selectedIndices],
        activeIndex: i,
        description: `Added ${(fraction * 100).toFixed(1)}% of item ${item.index}. Final value: ${totalValue.toFixed(2)}`,
        type: 'update'
      });
      break;
    }
  }

  return steps;
};

export const activitySelection = (startTimes: number[], endTimes: number[]): Step[] => {
  const steps: Step[] = [];
  const activities = startTimes.map((s, i) => ({
    start: s,
    end: endTimes[i],
    index: i
  }));

  // Sort by end time ascending
  const sortedActivities = [...activities].sort((a, b) => a.end - b.end);

  const selectedIndices: number[] = [];
  let lastEnd = -1;

  steps.push({
    items: sortedActivities.map(a => ({ ...a, weight: a.start, value: a.end })), // Reuse items structure for visualization
    selectedIndices: [],
    activeIndex: -1,
    description: 'Sort activities by end time',
    type: 'visit'
  });

  for (let i = 0; i < sortedActivities.length; i++) {
    const activity = sortedActivities[i];
    steps.push({
      items: sortedActivities.map(a => ({ ...a, weight: a.start, value: a.end })),
      selectedIndices: [...selectedIndices],
      activeIndex: i,
      description: `Checking activity ${activity.index} (Start: ${activity.start}, End: ${activity.end})`,
      type: 'compare'
    });

    if (activity.start >= lastEnd) {
      selectedIndices.push(i);
      lastEnd = activity.end;
      
      steps.push({
        items: sortedActivities.map(a => ({ ...a, weight: a.start, value: a.end })),
        selectedIndices: [...selectedIndices],
        activeIndex: i,
        description: `Selected activity ${activity.index}. It doesn't overlap with the last selected activity.`,
        type: 'update'
      });
    } else {
      steps.push({
        items: sortedActivities.map(a => ({ ...a, weight: a.start, value: a.end })),
        selectedIndices: [...selectedIndices],
        activeIndex: i,
        description: `Skipped activity ${activity.index} due to overlap.`,
        type: 'compare'
      });
    }
  }

  return steps;
};
