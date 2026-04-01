import { Step } from '../../types';

export const reverseString = (s: string): Step[] => {
  const steps: Step[] = [];
  const chars = s.split('');
  let left = 0;
  let right = chars.length - 1;

  while (left < right) {
    steps.push({
      data: chars.map(c => c.charCodeAt(0)),
      highlights: [left, right],
      description: `Current string: ${chars.join('')}. Swapping ${chars[left]} and ${chars[right]}`,
      type: 'compare'
    });

    const temp = chars[left];
    chars[left] = chars[right];
    chars[right] = temp;

    steps.push({
      data: chars.map(c => c.charCodeAt(0)),
      highlights: [left, right],
      description: `Swapped. New string: ${chars.join('')}`,
      type: 'swap'
    });

    left++;
    right--;
  }

  steps.push({
    data: chars.map(c => c.charCodeAt(0)),
    highlights: [],
    description: `Final reversed string: ${chars.join('')}`,
    type: 'swap'
  });

  return steps;
};

export const palindromeCheck = (s: string): Step[] => {
  const steps: Step[] = [];
  const chars = s.split('');
  let left = 0;
  let right = chars.length - 1;
  let isPalindrome = true;

  while (left < right) {
    steps.push({
      data: chars.map(c => c.charCodeAt(0)),
      highlights: [left, right],
      description: `Comparing ${chars[left]} and ${chars[right]}`,
      type: 'compare'
    });

    if (chars[left] !== chars[right]) {
      isPalindrome = false;
      break;
    }

    left++;
    right--;
  }

  steps.push({
    data: chars.map(c => c.charCodeAt(0)),
    highlights: [],
    description: `The string is ${isPalindrome ? '' : 'not '}a palindrome`,
    type: 'swap'
  });

  return steps;
};
