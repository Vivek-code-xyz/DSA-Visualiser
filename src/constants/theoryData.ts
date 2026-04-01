export interface Theory {
  title: string;
  description: string;
  pseudocode: string;
  complexity: {
    time: string;
    space: string;
  };
}

export const THEORY_DATA: Record<string, Theory> = {
  'bubble-sort': {
    title: 'Bubble Sort',
    description: `Bubble Sort is one of the most fundamental and intuitive sorting algorithms. It is often the first sorting algorithm taught to computer science students because its logic is straightforward and easy to visualize. The algorithm works by repeatedly stepping through the list to be sorted, comparing each pair of adjacent items and swapping them if they are in the wrong order. This process is repeated until no more swaps are needed, which indicates that the list is sorted.

The algorithm gets its name because smaller elements "bubble" to the top of the list (beginning of the array) while larger elements sink to the bottom (end of the array). Imagine a column of water where bubbles of different sizes are rising; the larger bubbles move faster and reach the top first, but in this analogy, the "heavier" (larger) elements sink to the bottom.

### Detailed Step-by-Step Process:
1. **Initial State:** Start with an unsorted array of n elements.
2. **First Pass:**
   - Compare the first and second elements. If the first is greater than the second, swap them.
   - Compare the second and third elements. If the second is greater than the third, swap them.
   - Continue this process until the end of the array. By the end of this pass, the largest element is guaranteed to be at the last position.
3. **Subsequent Passes:**
   - Repeat the same process for the remaining n-1 elements.
   - In each pass, the next largest element "sinks" to its correct position at the end of the unsorted portion.
4. **Termination:** The algorithm stops when a full pass is completed without any swaps, meaning the array is fully sorted.

### Optimization - The "Early Exit" Strategy:
The basic version of Bubble Sort always runs in O(n²) time, even if the array is already sorted. However, we can optimize it by adding a flag (e.g., 'swapped') that tracks whether any swaps occurred during a pass. If no swaps were made, the array is already sorted, and we can terminate the algorithm early. This improves the best-case time complexity to O(n).

### Characteristics and Properties:
- **Stable Sort:** Bubble Sort is stable, meaning it preserves the relative order of equal elements. This is important when sorting objects with multiple keys.
- **In-place Sorting:** It requires only a constant amount O(1) of additional memory space, as it sorts the array by swapping elements within the original structure.
- **Adaptive:** With the early exit optimization, it performs fewer operations on nearly sorted data.
- **Comparison-based:** It relies on comparing elements to determine their order.

### Complexity Analysis:
- **Time Complexity:**
  - **Best Case:** O(n) when the array is already sorted (with early exit optimization).
  - **Average Case:** O(n²) because, on average, half of the elements will need to be swapped in each pass.
  - **Worst Case:** O(n²) when the array is sorted in reverse order, requiring the maximum number of swaps and passes.
- **Space Complexity:** O(1) as it only uses a few extra variables for swapping and loop control.

### Real-world Applications and Limitations:
While Bubble Sort is rarely used in production environments for large datasets due to its O(n²) complexity, it has some niche applications:
- **Educational Tool:** Its simplicity makes it perfect for teaching the basics of algorithms and complexity.
- **Small Datasets:** For very small arrays (e.g., less than 10-20 elements), the overhead of more complex algorithms like Quick Sort might make Bubble Sort comparable or even slightly faster due to its low constant factors.
- **Nearly Sorted Data:** In cases where only a few elements are out of place, Bubble Sort can be quite efficient.
- **Computer Graphics:** It is sometimes used in graphics hardware where its simple logic can be easily implemented in circuits.

### Common Pitfalls:**
- **Forgetting the Optimization:** Without the 'swapped' flag, the algorithm is unnecessarily slow on sorted data.
- **Off-by-one Errors:** Being careful with loop boundaries (e.g., i < n-1) is crucial to avoid out-of-bounds access.`,
    pseudocode: `procedure bubbleSort(A : list of sortable items)
    n := length(A)
    repeat
        swapped := false
        for i := 1 to n-1 inclusive do
            if A[i-1] > A[i] then
                swap(A[i-1], A[i])
                swapped := true
            end if
        end for
        n := n - 1
    until not swapped
end procedure`,
    complexity: { time: "O(n²)", space: "O(1)" }
  },
  'quick-sort': {
    title: 'Quick Sort',
    description: `Quick Sort is a highly efficient, comparison-based sorting algorithm that uses a divide-and-conquer strategy. Developed by Tony Hoare in 1959, it remains one of the most widely used sorting algorithms today due to its excellent average-case performance and relatively simple implementation. The core idea is to pick a 'pivot' element and partition the array into two sub-arrays: elements less than the pivot and elements greater than the pivot.

The sub-arrays are then sorted recursively. This process continues until the base case of an array with zero or one element is reached, which is inherently sorted.

### The Divide and Conquer Strategy:
1. **Pick a Pivot:** Select an element from the array to be the pivot. The choice of pivot can significantly affect performance (common strategies include picking the first, last, middle, or a random element).
2. **Partitioning:** Reorder the array so that all elements with values less than the pivot come before it, and all elements with values greater than the pivot come after it. After partitioning, the pivot is in its final sorted position. This is the "workhorse" step of the algorithm.
3. **Recursion:** Recursively apply the above steps to the sub-array of elements with smaller values and separately to the sub-array of elements with greater values.

### Detailed Partitioning Logic (Lomuto Partition Scheme):
- Use a pointer 'i' to track the boundary of elements less than the pivot.
- Iterate through the array with a pointer 'j'.
- If A[j] is less than the pivot, increment 'i' and swap A[i] with A[j].
- Finally, swap the pivot with A[i+1] to put it in its correct place.

### Characteristics and Properties:
- **Divide and Conquer:** It breaks the problem into smaller, independent sub-problems.
- **In-place Sorting:** While it requires O(log n) stack space for recursion, it sorts the data within the original array, making it memory-efficient.
- **Not Stable:** Quick Sort does not necessarily preserve the relative order of equal elements.
- **Cache Friendly:** It has good locality of reference, making it perform well on modern CPU architectures.

### Complexity Analysis:
- **Time Complexity:**
  - **Best Case:** O(n log n) when the pivot always divides the array into two nearly equal halves.
  - **Average Case:** O(n log n). This is the expected performance for random data.
  - **Worst Case:** O(n²) when the pivot is always the smallest or largest element (e.g., already sorted array with the first/last element as pivot). This can be mitigated using randomized pivot selection.
- **Space Complexity:** O(log n) on average for the recursion stack. In the worst case, it can be O(n).

### Real-world Applications:
Quick Sort is the default sorting algorithm in many programming languages (like C's qsort, Java's primitive sorting, and many implementations of C++'s std::sort). It is preferred for:
- **Large Datasets:** Its average-case efficiency is hard to beat.
- **Embedded Systems:** Its in-place nature is valuable when memory is limited.
- **Commercial Computing:** Used in various data processing tasks where speed is critical.

### Optimization Techniques:**
- **Randomized Pivot:** Choosing a random pivot helps avoid the O(n²) worst-case on sorted data.
- **Median-of-Three:** Choosing the median of the first, middle, and last elements as the pivot.
- **Hybrid Approach:** Switching to Insertion Sort for very small sub-arrays (e.g., size < 10) to reduce recursion overhead.
- **Tail Recursion Optimization:** Reducing the stack depth by always recursing into the smaller sub-array first.`,
    pseudocode: `procedure quickSort(A, low, high)
    if low < high then
        p := partition(A, low, high)
        quickSort(A, low, p - 1)
        quickSort(A, p + 1, high)
    end if
end procedure

procedure partition(A, low, high)
    pivot := A[high]
    i := low - 1
    for j := low to high - 1 do
        if A[j] <= pivot then
            i := i + 1
            swap A[i] with A[j]
        end if
    end for
    swap A[i + 1] with A[high]
    return i + 1
end procedure`,
    complexity: { time: "O(n log n)", space: "O(log n)" }
  },
  'dijkstra': {
    title: "Dijkstra's Algorithm",
    description: `Dijkstra's Algorithm is a classic greedy algorithm used to find the shortest paths from a single source node to all other nodes in a weighted graph. It was conceived by computer scientist Edsger W. Dijkstra in 1956 and published three years later. The algorithm is fundamental to network routing and geographical mapping applications.

The algorithm works by maintaining a set of nodes whose shortest distance from the source is already known. In each step, it selects the node with the minimum tentative distance from the source among the nodes that haven't been processed yet.

### Core Logic and Step-by-Step Process:
1. **Initialization:**
   - Assign a distance value to every node: set it to zero for the source node and infinity for all other nodes.
   - Mark all nodes as unvisited. Create a set of all the unvisited nodes called the 'unvisited set'.
   - Use a priority queue to efficiently find the node with the minimum distance.
2. **Main Loop:**
   - While the unvisited set is not empty:
     - Select the unvisited node with the smallest tentative distance. Let this node be 'u'.
     - For each neighbor 'v' of 'u' that is still unvisited:
       - Calculate its tentative distance through 'u': 'alt = dist[u] + weight(u, v)'.
       - If 'alt' is less than the current assigned distance 'dist[v]', update 'dist[v] = alt'.
     - Mark node 'u' as visited. A visited node will never be checked again.
3. **Termination:** The algorithm finishes when all nodes have been visited or when the smallest tentative distance among the unvisited nodes is infinity (meaning they are unreachable from the source).

### Important Considerations:
- **Non-negative Weights:** Dijkstra's algorithm only works correctly for graphs with non-negative edge weights. If the graph has negative weights, algorithms like Bellman-Ford must be used.
- **Greedy Choice:** The algorithm makes the locally optimal choice at each step (picking the closest node) in the hope that this will lead to a globally optimal solution.

### Characteristics and Properties:
- **Greedy Approach:** It always expands the node with the current shortest path.
- **Optimal Substructure:** A shortest path from A to C through B contains the shortest path from A to B.
- **Single Source:** It finds paths from one specific node to all others.

### Complexity Analysis:
- **Time Complexity:**
  - **Using an Adjacency Matrix:** O(V²), where V is the number of vertices.
  - **Using an Adjacency List and Binary Heap:** O((V + E) log V), where E is the number of edges. This is the most common implementation.
  - **Using Fibonacci Heap:** O(E + V log V), which is theoretically faster for dense graphs.
- **Space Complexity:** O(V) to store the distances and the priority queue.

### Real-world Applications:
- **GPS and Mapping:** Finding the shortest driving route between two locations.
- **Network Routing:** Protocols like OSPF (Open Shortest Path First) use Dijkstra's to find the best path for data packets.
- **Robotics:** Path planning for autonomous vehicles to avoid obstacles and reach a destination efficiently.
- **Social Networks:** Finding the "degree of separation" between two people.

### Common Pitfalls:**
- **Negative Edge Weights:** Using Dijkstra on a graph with negative weights will lead to incorrect results.
- **Large Graphs:** For extremely large graphs, even O(E log V) might be slow, requiring more advanced techniques like A* search or contraction hierarchies.`,
    pseudocode: `function Dijkstra(Graph, source):
    dist[source] := 0
    for each vertex v in Graph:
        if v != source:
            dist[v] := infinity
        add v to PriorityQueue

    while PriorityQueue is not empty:
        u := PriorityQueue.extract_min()
        for each neighbor v of u:
            alt := dist[u] + weight(u, v)
            if alt < dist[v]:
                dist[v] := alt
                PriorityQueue.decrease_priority(v, alt)
    return dist`,
    complexity: { time: "O((V + E) log V)", space: "O(V)" }
  },
  'selection-sort': {
    title: 'Selection Sort',
    description: `Selection Sort is a simple and intuitive comparison-based sorting algorithm. It works by repeatedly selecting the smallest (or largest, depending on the sorting order) element from the unsorted portion of the array and moving it to its correct position in the sorted portion.

The algorithm effectively divides the input array into two parts:
1. The **sorted sub-array**, which is built up from left to right at the beginning of the array.
2. The **unsorted sub-array**, which contains the remaining elements to be sorted.

### Step-by-Step Process:
1. **Initial State:** The entire array is considered unsorted. The sorted sub-array is empty.
2. **Find the Minimum:** Start from the first element of the unsorted sub-array. Iterate through the rest of the unsorted elements to find the smallest value.
3. **Swap:** Once the minimum element is found, swap it with the first element of the unsorted sub-array. This element is now part of the sorted sub-array.
4. **Update Boundary:** Move the boundary between the sorted and unsorted sub-arrays one position to the right.
5. **Repeat:** Repeat steps 2-4 for the remaining unsorted elements until only one element is left in the unsorted part (which will naturally be the largest and already in its correct place).

### Key Characteristics:
- **In-place Sorting:** It requires only a constant amount of extra memory space (O(1)), as it sorts the array by swapping elements within the original structure.
- **Unstable Sorting:** By default, Selection Sort is not stable. Swapping can change the relative order of elements with equal keys. For example, if you have two '5's, the one that appears later might be swapped to a position before the first '5'.
- **Performance:** Its performance is consistent regardless of the initial order of elements. Whether the array is already sorted, reverse-sorted, or random, it always performs the same number of comparisons.

### Complexity Analysis:
- **Time Complexity:**
  - **Best Case:** O(n²) - Even if the array is already sorted, the algorithm still performs all comparisons to find the minimum.
  - **Average Case:** O(n²) - On average, it performs n(n-1)/2 comparisons.
  - **Worst Case:** O(n²) - Occurs when the array is sorted in reverse order.
- **Space Complexity:** O(1) - Only a few auxiliary variables are used for indices and swapping.

### Real-world Applications:
- **Small Data Sets:** Due to its simplicity and low overhead, it can be useful for sorting small arrays where more complex algorithms might be overkill.
- **Memory-Constrained Systems:** Since it is an in-place sort with minimal memory requirements, it's suitable for embedded systems with very limited RAM.
- **Minimizing Swaps:** Selection Sort is unique because it performs at most O(n) swaps. In systems where writing to memory is significantly more expensive than reading (like some types of Flash memory), Selection Sort might be preferred over algorithms that perform more swaps (like Bubble Sort).

### Common Pitfalls:**
- **Inefficiency on Large Data:** With O(n²) complexity, it becomes extremely slow as the number of elements increases. For large datasets, algorithms like Quick Sort or Merge Sort are much more efficient.
- **Stability Issues:** If maintaining the relative order of equal elements is important, Selection Sort should be avoided or modified to be stable (though this usually increases complexity).`,
    pseudocode: `procedure selectionSort(A: list of sortable items)
    n := length(A)
    for i := 0 to n - 2
        minIndex := i
        for j := i + 1 to n - 1
            if A[j] < A[minIndex]
                minIndex := j
        if minIndex != i
            swap(A[i], A[minIndex])
end procedure`,
    complexity: { time: "O(n²)", space: "O(1)" }
  },
  'kadane': {
    title: "Kadane's Algorithm",
    description: `Kadane's Algorithm is a highly efficient dynamic programming approach used to find the maximum sum of a contiguous sub-array within a one-dimensional array of numbers. It was proposed by Jay Kadane in 1984 and is a classic example of how a problem with O(n²) or O(n³) complexity can be optimized to O(n).

The problem, known as the **Maximum Subarray Problem**, asks for the contiguous sub-array (containing at least one number) which has the largest sum. Kadane's algorithm solves this in a single pass through the array.

### Step-by-Step Process:
1. **Initialize:** Define two variables: 'max_so_far' (to store the global maximum sum found) and 'current_max' (to store the maximum sum ending at the current position).
   - Initialize 'max_so_far' to the smallest possible value (e.g., negative infinity or the first element).
   - Initialize 'current_max' to 0.
2. **Iterate:** For each element 'x' in the array:
   - **Update current_max:** Add 'x' to 'current_max'.
   - **Check for Improvement:** If 'current_max' is greater than 'max_so_far', update 'max_so_far = current_max'.
   - **Reset if Negative:** If 'current_max' becomes negative, reset it to 0. This is because any sub-array starting with a negative sum will only decrease the sum of a subsequent sub-array.
3. **Result:** After iterating through the entire array, 'max_so_far' will contain the maximum sum of any contiguous sub-array.

### Key Characteristics:
- **Dynamic Programming:** It uses the optimal solution of a sub-problem (maximum sum ending at the previous index) to find the optimal solution for the current problem.
- **Linear Efficiency:** It processes each element exactly once, leading to O(n) time complexity.
- **In-place Logic:** It only requires a constant amount of extra space (O(1)), as it doesn't need to store any additional data structures.
- **Handling Negative Numbers:** The algorithm works even if the array contains negative numbers. If all numbers are negative, the algorithm (in some variations) returns the largest single element.

### Complexity Analysis:
- **Time Complexity:** O(n) - The algorithm performs a single linear scan of the array.
- **Space Complexity:** O(1) - Only two variables are used to track the sums, regardless of the input size.

### Real-world Applications:
- **Financial Analysis:** Identifying the period of maximum profit or minimum loss in a series of stock price changes.
- **Image Processing:** Finding the brightest or most intense contiguous region in a 1D signal or scanline.
- **Genomic Data Analysis:** Identifying regions in a DNA sequence with a high concentration of specific genes or patterns.
- **Data Mining:** Finding the most significant contiguous patterns in time-series data.

### Common Pitfalls:**
- **All Negative Numbers:** If the array consists only of negative numbers, the basic version (resetting to 0) might return 0. A common modification is to initialize 'max_so_far' to the first element and 'current_max' to the first element, then iterate from the second element.
- **Empty Arrays:** The algorithm should be guarded against empty input arrays to avoid errors.
- **Contiguous Requirement:** Remember that this algorithm only finds the maximum sum for *contiguous* sub-arrays, not for any arbitrary subset of elements.`,
    pseudocode: `procedure maxSubArraySum(A: list of numbers)
    max_so_far := -infinity
    current_max := 0
    
    for each x in A
        current_max := current_max + x
        if max_so_far < current_max
            max_so_far := current_max
        if current_max < 0
            current_max := 0
            
    return max_so_far
end procedure`,
    complexity: { time: "O(n)", space: "O(1)" }
  },
  'fibonacci-dp': {
    title: 'Fibonacci (DP)',
    description: `The Fibonacci sequence is a series of numbers where each number is the sum of the two preceding ones, usually starting with 0 and 1. While the recursive approach to calculating Fibonacci numbers is intuitive, it is highly inefficient due to redundant calculations. Dynamic Programming (DP) provides a much more efficient solution by storing the results of sub-problems.

There are two main approaches to Dynamic Programming: **Top-Down (Memoization)** and **Bottom-Up (Tabulation)**. The visualization here typically focuses on the Bottom-Up approach.

### The Problem with Simple Recursion:
In a simple recursive implementation, to calculate 'fib(5)', the function calls 'fib(4)' and 'fib(3)'. Then 'fib(4)' calls 'fib(3)' and 'fib(2)', and so on. Notice that 'fib(3)' is calculated multiple times. As 'n' increases, the number of redundant calls grows exponentially, leading to a time complexity of O(2ⁿ).

### The Dynamic Programming Solution (Bottom-Up):
1. **Base Cases:** Define the first two numbers of the sequence: 'f[0] = 0' and 'f[1] = 1'.
2. **Tabulation:** Create an array (or table) of size 'n+1' to store the Fibonacci numbers.
3. **Iterative Calculation:** Starting from 'i = 2' up to 'n', calculate each Fibonacci number using the previously stored values: 'f[i] = f[i-1] + f[i-2]'.
4. **Result:** The value at 'f[n]' is the n-th Fibonacci number.

### Key Characteristics:
- **Efficiency:** By storing results, each Fibonacci number is calculated exactly once.
- **Optimal Substructure:** The n-th Fibonacci number is built directly from the optimal solutions of its sub-problems (n-1 and n-2).
- **Overlapping Sub-problems:** The recursive structure has many overlapping sub-problems, which DP exploits.
- **Space-Time Trade-off:** We use extra space (the array) to significantly reduce the time complexity.

### Complexity Analysis:
- **Time Complexity:** O(n) - We perform a single loop from 2 to n.
- **Space Complexity:** O(n) - We use an array of size n+1 to store the sequence. (Note: This can be optimized to O(1) by only storing the last two values).

### Real-world Applications:
- **Financial Modeling:** Predicting growth patterns or analyzing market trends.
- **Computer Graphics:** Generating natural-looking patterns like spirals or leaf arrangements.
- **Algorithm Design:** Fibonacci heaps are used in efficient implementations of Dijkstra's and Prim's algorithms.
- **Resource Allocation:** Solving problems related to optimal scheduling or partitioning.

### Common Pitfalls:**
- **Integer Overflow:** Fibonacci numbers grow very quickly. For large 'n', the values will exceed the capacity of standard 32-bit or even 64-bit integers.
- **Memory Usage:** For extremely large 'n', an O(n) space complexity might be problematic, requiring the O(1) space optimization.`,
    pseudocode: `procedure fibonacciDP(n)
    if n <= 1
        return n
    
    f := array of size n + 1
    f[0] := 0
    f[1] := 1
    
    for i := 2 to n
        f[i] := f[i-1] + f[i-2]
        
    return f[n]
end procedure`,
    complexity: { time: "O(n)", space: "O(n)" }
  },
  'heap-sort': {
    title: 'Heap Sort',
    description: `Heap Sort is a comparison-based sorting technique based on a Binary Heap data structure. It can be thought of as an improved selection sort where we use a heap to find the maximum (or minimum) element efficiently.

A Binary Heap is a complete binary tree where each node is greater than or equal to its children (Max Heap) or less than or equal to its children (Min Heap).

### How it Works:
1. **Build a Max Heap:** Transform the input array into a max heap. The largest element is now at the root (index 0).
2. **Extract Maximum:** Swap the root with the last element of the heap. Reduce the heap size by one.
3. **Heapify:** Restore the max heap property for the new root.
4. **Repeat:** Continue extracting the maximum and heapifying until the heap size is one.

### Key Characteristics:
- **In-place:** It requires only O(1) extra space.
- **Not Stable:** It does not preserve the relative order of equal elements.
- **Consistent Performance:** Guaranteed O(n log n) time complexity.
- **Comparison-Based:** Like Merge Sort and Quick Sort, it sorts by comparing elements.
- **Divide and Conquer:** It conceptually divides the array into a sorted and an unsorted part.

### Complexity Analysis:
- **Time Complexity:**
  - **Best Case:** O(n log n) - Even if the array is already sorted, building the heap and extracting elements takes O(n log n).
  - **Average Case:** O(n log n) - On average, the heap operations maintain this complexity.
  - **Worst Case:** O(n log n) - The worst-case scenario is also O(n log n), making it very predictable.
- **Space Complexity:** O(1) - It sorts the array in place, requiring only a constant amount of extra memory.

### Real-world Applications:
- **Priority Queues:** Heaps are the fundamental data structure for implementing priority queues.
- **Operating Systems:** Used in process scheduling where tasks with higher priority need to be executed first.
- **Embedded Systems:** Due to its O(1) space complexity and predictable O(n log n) time, it's ideal for systems with limited memory.
- **Finding the k-th Largest/Smallest Element:** A heap can efficiently find the k-th extreme element without sorting the entire array.

### Common Pitfalls:**
- **Cache Performance:** Heap sort has poor cache locality compared to Quick Sort because it jumps around the array frequently.
- **Stability:** If the relative order of equal elements must be preserved, Heap Sort is not suitable.
- **Implementation Complexity:** Properly implementing the 'heapify' logic can be more error-prone than simpler sorts like Selection Sort.`,
    pseudocode: `procedure heapSort(A)
    n := length(A)
    
    // Build max heap
    for i := floor(n/2) - 1 down to 0
        heapify(A, n, i)
        
    // Extract elements from heap
    for i := n - 1 down to 1
        swap(A[0], A[i])
        heapify(A, i, 0)
end procedure

procedure heapify(A, n, i)
    largest := i
    left := 2*i + 1
    right := 2*i + 2
    
    if left < n and A[left] > A[largest]
        largest := left
        
    if right < n and A[right] > A[largest]
        largest := right
        
    if largest != i
        swap(A[i], A[largest])
        heapify(A, n, largest)
end procedure`,
    complexity: { time: "O(n log n)", space: "O(1)" }
  },
  'shell-sort': {
    title: 'Shell Sort',
    description: `Shell Sort is an optimization of Insertion Sort that allows the exchange of items that are far apart. The idea is to arrange the list of elements so that, starting anywhere, taking every h-th element produces a sorted list. Such a list is said to be h-sorted.

### Step-by-Step Process:
1. **Choose Gap:** Start with a large gap 'h' (e.g., n/2).
2. **Gapped Insertion Sort:** Perform a gapped insertion sort for this gap.
3. **Reduce Gap:** Reduce the gap (e.g., h = h/2) and repeat step 2.
4. **Final Pass:** The last pass is a standard insertion sort (gap = 1), but by this time, the array is almost sorted, making it very fast.

### Complexity Analysis:
- **Time Complexity:** Depends on the gap sequence. For the shell sequence (n/2, n/4, ...), it's O(n²). For better sequences like Sedgewick's, it can be O(n log² n).
- **Space Complexity:** O(1) - Sorting is done in-place.`,
    complexity: { time: 'O(n log² n)', space: 'O(1)' },
    pseudocode: `procedure shellSort(A)
    n := length(A)
    gap := n / 2
    while gap > 0
        for i from gap to n - 1
            temp := A[i]
            j := i
            while j >= gap and A[j - gap] > temp
                A[j] := A[j - gap]
                j := j - gap
            A[j] := temp
        gap := gap / 2
end procedure`,
  },
  'jump-search': {
    title: 'Jump Search',
    description: `Jump Search is a searching algorithm for sorted arrays. It works by jumping ahead by fixed steps (e.g., √n) to find the block where the target might exist, and then performing a linear search within that block.

### Step-by-Step Process:
1. **Determine Step:** The optimal step size is 'm = √n'.
2. **Jump:** Jump from index 0, m, 2m, ... until 'A[min(km, n)-1]' is greater than or equal to the target.
3. **Linear Search:** Perform a linear search in the block from '(k-1)m' to 'km'.
4. **Result:** If the target is found, return its index; otherwise, return -1.

### Complexity Analysis:
- **Time Complexity:** O(√n) - Better than linear search but worse than binary search.
- **Space Complexity:** O(1) - No extra space required.`,
    complexity: { time: 'O(√n)', space: 'O(1)' },
    pseudocode: `procedure jumpSearch(A, target)
    n := length(A)
    step := floor(sqrt(n))
    prev := 0
    while A[min(step, n) - 1] < target
        prev := step
        step := step + floor(sqrt(n))
        if prev >= n return -1
    while A[prev] < target
        prev := prev + 1
        if prev == min(step, n) return -1
    if A[prev] == target return prev
    return -1
end procedure`,
  },
  'interpolation-search': {
    title: 'Interpolation Search',
    description: `Interpolation Search is an improved version of Binary Search for sorted arrays where values are uniformly distributed. It estimates the position of the target based on its value relative to the range of values in the array.

### Step-by-Step Process:
1. **Calculate Position:** Use the interpolation formula:
   'pos = low + [(target - A[low]) * (high - low) / (A[high] - A[low])]'
2. **Compare:**
   - If 'A[pos] == target', return 'pos'.
   - If 'A[pos] < target', search in the right half: 'low = pos + 1'.
   - If 'A[pos] > target', search in the left half: 'high = pos - 1'.
3. **Repeat:** Continue until the target is found or 'low > high'.

### Complexity Analysis:
- **Time Complexity:** O(log log n) on average for uniform distributions; O(n) in the worst case.
- **Space Complexity:** O(1).`,
    complexity: { time: 'O(log log n)', space: 'O(1)' },
    pseudocode: `procedure interpolationSearch(A, target)
    low := 0, high := length(A) - 1
    while low <= high and target >= A[low] and target <= A[high]
        pos := low + floor(((target - A[low]) * (high - low)) / (A[high] - A[low]))
        if A[pos] == target return pos
        if A[pos] < target low := pos + 1
        else high := pos - 1
    return -1
end procedure`,
  },
  'binary-search': {
    title: 'Binary Search',
    description: `Binary Search is a highly efficient algorithm for finding a target value within a **sorted** array. It follows the **Divide and Conquer** principle, repeatedly halving the search space until the target is found or the search space is exhausted.

The key to Binary Search's efficiency is that it eliminates half of the remaining elements in each step, leading to logarithmic time complexity. This makes it significantly faster than linear search for large datasets.

### Step-by-Step Process:
1. **Initial State:** Start with the entire sorted array. Define two pointers: 'low' at the beginning (index 0) and 'high' at the end (index n-1).
2. **Find Middle:** Calculate the middle index: 'mid = low + (high - low) / 2'. (Using this formula instead of '(low + high) / 2' prevents potential integer overflow).
3. **Compare:**
   - **Target Found:** If 'A[mid]' is equal to the target, the search is successful. Return 'mid'.
   - **Search Left:** If the target is less than 'A[mid]', it must be in the left half. Update 'high = mid - 1'.
   - **Search Right:** If the target is greater than 'A[mid]', it must be in the right half. Update 'low = mid + 1'.
4. **Repeat:** Continue steps 2 and 3 as long as 'low <= high'.
5. **Target Not Found:** If the loop finishes and 'low > high', the target is not in the array. Return a value indicating failure (e.g., -1).

### Key Characteristics:
- **Sorted Data Requirement:** Binary Search **only** works on arrays that are already sorted. If the data is unsorted, it must be sorted first, which typically takes O(n log n) time.
- **Logarithmic Efficiency:** It reduces the search space by half in each step, making it extremely fast for large datasets. For an array of 1 million elements, it takes at most 20 comparisons.
- **Divide and Conquer:** It's a classic example of the divide and conquer strategy, breaking a large problem into smaller, more manageable sub-problems.
- **Space Efficiency:** The iterative version uses constant extra space (O(1)).

### Complexity Analysis:
- **Time Complexity:**
  - **Best Case:** O(1) - The target is exactly at the middle of the initial array.
  - **Average Case:** O(log n) - On average, it takes log₂n comparisons.
  - **Worst Case:** O(log n) - The target is at either end of the array or not present at all.
- **Space Complexity:**
  - **Iterative:** O(1) - Only a few variables for pointers and the middle index.
  - **Recursive:** O(log n) - Due to the recursion stack depth.

### Real-world Applications:
- **Database Indexing:** Most databases use B-trees or similar structures that rely on binary search principles to quickly find records.
- **Debugging (Git Bisect):** Finding the specific commit that introduced a bug by binary searching through the commit history.
- **Mathematical Calculations:** Finding the square root of a number or solving equations using the bisection method.
- **Dictionary Lookups:** Quickly finding a word in a sorted dictionary or a name in a phone book.

### Common Pitfalls:**
- **Unsorted Data:** Attempting to use Binary Search on unsorted data will yield incorrect results.
- **Integer Overflow:** Using '(low + high) / 2' can cause an overflow if the sum exceeds the maximum value of an integer.
- **Off-by-one Errors:** Incorrectly updating the 'low' or 'high' pointers (e.g., using 'high = mid' instead of 'high = mid - 1') can lead to infinite loops or missing the target.`,
    pseudocode: `procedure binarySearch(A: sorted list, target: value)
    low := 0
    high := length(A) - 1
    
    while low <= high
        mid := low + (high - low) / 2
        if A[mid] == target
            return mid
        else if A[mid] < target
            low := mid + 1
        else
            high := mid - 1
            
    return -1
end procedure`,
    complexity: { time: "O(log n)", space: "O(1)" }
  },
  'inorder': {
    title: 'Inorder Traversal',
    description: `Inorder traversal is a depth-first search (DFS) technique for binary trees. In this traversal, the left subtree is visited first, then the root node, and finally the right subtree.

### Step-by-Step Process:
1. **Traverse Left:** Recursively call the inorder function on the left child.
2. **Visit Root:** Process the current node (e.g., print its value).
3. **Traverse Right:** Recursively call the inorder function on the right child.

### Key Characteristics:
- **Sorted Order:** For a Binary Search Tree (BST), inorder traversal visits nodes in non-decreasing order.
- **Recursive Nature:** Naturally implemented using recursion, but can also be done iteratively using a stack.

### Complexity Analysis:
- **Time Complexity:** O(n) - Every node is visited exactly once.
- **Space Complexity:** O(h) - Where 'h' is the height of the tree (due to the recursion stack).`,
    complexity: { time: 'O(n)', space: 'O(h)' },
    pseudocode: `procedure inorder(node)
    if node is not null
        inorder(node.left)
        visit(node)
        inorder(node.right)
end procedure`,
  },
  'preorder': {
    title: 'Preorder Traversal',
    description: `Preorder traversal is a depth-first search (DFS) technique where the root node is visited first, followed by the left subtree, and then the right subtree.

### Step-by-Step Process:
1. **Visit Root:** Process the current node.
2. **Traverse Left:** Recursively call the preorder function on the left child.
3. **Traverse Right:** Recursively call the preorder function on the right child.

### Key Characteristics:
- **Root First:** Useful for creating a copy of the tree or evaluating prefix expressions.

### Complexity Analysis:
- **Time Complexity:** O(n)
- **Space Complexity:** O(h)`,
    complexity: { time: 'O(n)', space: 'O(h)' },
    pseudocode: `procedure preorder(node)
    if node is not null
        visit(node)
        preorder(node.left)
        preorder(node.right)
end procedure`,
  },
  'postorder': {
    title: 'Postorder Traversal',
    description: `Postorder traversal is a depth-first search (DFS) technique where the left subtree is visited first, then the right subtree, and finally the root node.

### Step-by-Step Process:
1. **Traverse Left:** Recursively call the postorder function on the left child.
2. **Traverse Right:** Recursively call the postorder function on the right child.
3. **Visit Root:** Process the current node.

### Key Characteristics:
- **Root Last:** Useful for deleting a tree or evaluating postfix expressions.

### Complexity Analysis:
- **Time Complexity:** O(n)
- **Space Complexity:** O(h)`,
    complexity: { time: 'O(n)', space: 'O(h)' },
    pseudocode: `procedure postorder(node)
    if node is not null
        postorder(node.left)
        postorder(node.right)
        visit(node)
end procedure`,
  },
  'level-order': {
    title: 'Level Order Traversal',
    description: `Level order traversal is a breadth-first search (BFS) technique for trees. It visits nodes level by level, from top to bottom and left to right.

### Step-by-Step Process:
1. **Initialize:** Create an empty queue and enqueue the root node.
2. **Iterate:** While the queue is not empty:
   - Dequeue a node and visit it.
   - Enqueue its left child (if it exists).
   - Enqueue its right child (if it exists).

### Complexity Analysis:
- **Time Complexity:** O(n)
- **Space Complexity:** O(w) - Where 'w' is the maximum width of the tree.`,
    complexity: { time: 'O(n)', space: 'O(w)' },
    pseudocode: `procedure levelOrder(root)
    if root is null return
    queue := empty queue
    queue.enqueue(root)
    while not queue.isEmpty()
        node := queue.dequeue()
        visit(node)
        if node.left is not null queue.enqueue(node.left)
        if node.right is not null queue.enqueue(node.right)
end procedure`,
  },
  'bst-search': {
    title: 'BST Search',
    description: `Binary Search Tree (BST) search leverages the property that for any node, all elements in its left subtree are smaller and all elements in its right subtree are larger.

### Step-by-Step Process:
1. **Compare:** Compare the target value with the current node's value.
2. **Found:** If they are equal, return the node.
3. **Search Left:** If the target is smaller, recursively search in the left subtree.
4. **Search Right:** If the target is larger, recursively search in the right subtree.
5. **Not Found:** If the subtree is null, the target is not in the tree.

### Complexity Analysis:
- **Time Complexity:** O(h) - Where 'h' is the height of the tree. O(log n) for balanced trees, O(n) for skewed trees.
- **Space Complexity:** O(h) for recursive implementation.`,
    complexity: { time: 'O(h)', space: 'O(h)' },
    pseudocode: `procedure bstSearch(node, target)
    if node is null or node.value == target return node
    if target < node.value return bstSearch(node.left, target)
    return bstSearch(node.right, target)
end procedure`,
  },
  'linear-search': {
    title: 'Linear Search',
    description: `Linear Search is the simplest and most straightforward algorithm for finding a target value within a list. It works by sequentially checking each element of the list until a match is found or the entire list has been searched.

Unlike Binary Search, Linear Search does not require the data to be sorted, making it highly versatile for unsorted or small datasets.

### Step-by-Step Process:
1. **Start:** Begin at the first element (index 0) of the list.
2. **Compare:** Compare the current element with the target value.
3. **Match Found:** If the current element is equal to the target, the search is successful. Return the current index.
4. **Move to Next:** If the current element is not the target, move to the next element in the list.
5. **Repeat:** Repeat steps 2-4 until a match is found or the end of the list is reached.
6. **End:** If the end of the list is reached and no match is found, return a value indicating failure (e.g., -1).

### Key Characteristics:
- **No Sorting Required:** It works on both sorted and unsorted data.
- **Simplicity:** Extremely easy to understand and implement.
- **Linear Efficiency:** The time taken grows linearly with the number of elements.
- **Versatility:** Can be used on any data structure that allows sequential access (e.g., arrays, linked lists).

### Complexity Analysis:
- **Time Complexity:**
  - **Best Case:** O(1) - The target is the very first element of the list.
  - **Average Case:** O(n) - On average, it takes n/2 comparisons.
  - **Worst Case:** O(n) - The target is the last element or not present at all.
- **Space Complexity:** O(1) - Only a single variable for the loop index is needed.

### Real-world Applications:
- **Small Datasets:** When the number of elements is small, the overhead of more complex search algorithms is not justified.
- **Unsorted Data:** When the data is not sorted and sorting it would be more expensive than a linear search.
- **Searching in Linked Lists:** Since linked lists do not support random access, linear search is the natural choice.
- **Finding Minimum/Maximum:** Finding the smallest or largest value in an unsorted list requires a linear scan.

### Common Pitfalls:**
- **Inefficiency on Large Data:** For large datasets, linear search is significantly slower than binary search or hash-based lookups.
- **Redundant Searches:** If the same list is searched multiple times, it's often better to sort the data once and use binary search or use a more efficient data structure like a hash map.`,
    pseudocode: `procedure linearSearch(A: list, target: value)
    n := length(A)
    for i := 0 to n - 1
        if A[i] == target
            return i
    return -1
end procedure`,
    complexity: { time: "O(n)", space: "O(1)" }
  },
  'prims': {
    title: "Prim's Algorithm",
    description: `Prim's Algorithm is a greedy algorithm used to find the Minimum Spanning Tree (MST) of a weighted, undirected, and connected graph. An MST is a subset of the edges of a graph that connects all the vertices together, without any cycles, and with the minimum possible total edge weight.

The algorithm starts with a single vertex and grows the MST one edge at a time by always choosing the smallest weight edge that connects a vertex in the MST to a vertex outside the MST.

### Step-by-Step Process:
1. **Initialization:** Start with an empty set for the MST and a set of unvisited vertices. Pick any starting vertex and add it to the MST.
2. **Find Minimum Edge:** Look at all the edges that connect a vertex already in the MST to a vertex not yet in the MST.
3. **Add to MST:** Select the edge with the minimum weight among these candidates. Add the new vertex and the edge to the MST.
4. **Repeat:** Repeat steps 2 and 3 until all vertices in the graph are included in the MST.
5. **Termination:** The algorithm finishes when all vertices are part of the MST.

### Key Characteristics:
- **Greedy Strategy:** It makes the locally optimal choice at each step (the smallest edge) with the hope that this will lead to a globally optimal solution (the MST).
- **Connected Graph:** Prim's algorithm requires the graph to be connected. If the graph is not connected, it will only find the MST for the component containing the starting vertex.
- **Vertex-Centric:** Unlike Kruskal's algorithm, which is edge-centric, Prim's algorithm grows the MST from a starting vertex.
- **Optimal Solution:** It is guaranteed to find the MST for any connected, weighted, undirected graph.

### Complexity Analysis:
- **Time Complexity:**
  - **Adjacency Matrix:** O(V²) - For each vertex, we scan all other vertices to find the minimum edge.
  - **Binary Heap + Adjacency List:** O(E log V) - Using a priority queue to efficiently find the minimum weight edge.
  - **Fibonacci Heap + Adjacency List:** O(E + V log V) - The most efficient theoretical implementation.
- **Space Complexity:** O(V) - To store the keys (minimum weights to connect each vertex) and the MST structure.

### Real-world Applications:
- **Network Design:** Designing efficient layouts for telecommunications, electrical grids, or water supply networks to minimize the total cost of cabling or piping.
- **Cluster Analysis:** In data mining, Prim's algorithm can be used to find clusters of data points by building an MST and removing the longest edges.
- **Approximation Algorithms:** It's used as a building block for solving more complex problems like the Traveling Salesperson Problem (TSP).
- **Circuit Design:** Laying out components on a circuit board to minimize the total length of the connections.

### Common Pitfalls:**
- **Disconnected Graphs:** If the graph has multiple components, Prim's will only find the MST for one component.
- **Negative Weights:** While Prim's works with negative weights (unlike Dijkstra's), it's important to remember it's for undirected graphs. For directed graphs, the problem is more complex (Arborescence).
- **Implementation Efficiency:** Using a simple array instead of a priority queue for large graphs will lead to poor performance (O(V²) vs O(E log V)).`,
    pseudocode: `procedure Prim(Graph, startVertex)
    MST := empty set
    visited := {startVertex}
    edges := all edges connected to startVertex
    
    while MST does not include all vertices
        find edge (u, v) in edges with minimum weight
        where u is in visited and v is not in visited
        
        add v to visited
        add (u, v) to MST
        add all edges connected to v to edges
    end while
    
    return MST
end procedure`,
    complexity: { time: "O(E log V)", space: "O(V)" }
  },
  'lcs': {
    title: 'Longest Common Subsequence',
    description: `The Longest Common Subsequence (LCS) problem is a classic dynamic programming problem. It involves finding the longest subsequence that is common to two given sequences. A subsequence is a sequence that can be derived from another sequence by deleting zero or more elements without changing the order of the remaining elements.

Unlike a substring, a subsequence does not have to be contiguous. For example, the LCS of "ABCDGH" and "AEDFHR" is "ADH", which has a length of 3.

### The Dynamic Programming Approach:
The problem has an optimal substructure and overlapping sub-problems, making it a perfect candidate for Dynamic Programming.

1. **Initialization:** Create a 2D table (matrix) 'L' of size '(m+1) x (n+1)', where 'm' and 'n' are the lengths of the two sequences 'X' and 'Y'.
2. **Base Cases:** Fill the first row and first column with 0s, representing the case where one of the sequences is empty.
3. **Iterative Filling:** Iterate through each cell '(i, j)' of the matrix:
   - **Match:** If 'X[i-1]' is equal to 'Y[j-1]', the LCS length increases by 1: 'L[i][j] = L[i-1][j-1] + 1'.
   - **No Match:** If they are not equal, the LCS length is the maximum of the LCS lengths excluding one of the characters: 'L[i][j] = max(L[i-1][j], L[i][j-1])'.
4. **Result:** The value at 'L[m][n]' is the length of the longest common subsequence.

### Key Characteristics:
- **Optimal Substructure:** The solution to the LCS problem for sequences of length 'm' and 'n' can be built from the solutions to smaller sub-problems.
- **Overlapping Sub-problems:** The recursive solution would repeatedly solve the same sub-problems. DP avoids this by storing results in a table.
- **Non-Contiguous:** It finds the longest sequence of common elements, regardless of their original positions, as long as their relative order is preserved.
- **Versatility:** It can be applied to strings, arrays, or any sequence of comparable elements.

### Complexity Analysis:
- **Time Complexity:** O(m * n) - We fill a 2D table of size '(m+1) x (n+1)'.
- **Space Complexity:** O(m * n) - We store the entire 2D table. (Note: This can be optimized to O(min(m, n)) if only the length is needed).

### Real-world Applications:
- **Bioinformatics:** Comparing DNA or protein sequences to find similarities and evolutionary relationships.
- **Version Control (Diff):** Tools like 'git diff' use LCS algorithms to find the differences between two versions of a file.
- **Plagiarism Detection:** Identifying common sequences of words between different documents.
- **Data Compression:** Finding common patterns to reduce the amount of data needed to represent sequences.

### Common Pitfalls:**
- **Substring vs. Subsequence:** It's easy to confuse the two. Remember that subsequences do not need to be contiguous.
- **Memory Usage:** For very long sequences (e.g., millions of characters), the O(m * n) space complexity can lead to memory exhaustion.
- **Off-by-one Errors:** Careful indexing is required when filling the DP table, especially when mapping sequence indices to table indices.`,
    pseudocode: `procedure LCS(X, Y)
    m := length(X)
    n := length(Y)
    L := 2D array of size (m + 1) x (n + 1)
    
    for i := 0 to m
        for j := 0 to n
            if i == 0 or j == 0
                L[i][j] := 0
            else if X[i-1] == Y[j-1]
                L[i][j] := L[i-1][j-1] + 1
            else
                L[i][j] := max(L[i-1][j], L[i][j-1])
        end for
    end for
    
    return L[m][n]
end procedure`,
    complexity: { time: "O(m*n)", space: "O(m*n)" }
  },
  'bfs': {
    title: 'Breadth-First Search (BFS)',
    description: `Breadth-First Search (BFS) is a fundamental graph traversal algorithm. It starts at a designated source node and explores all its neighboring nodes at the current depth level before moving on to nodes at the next depth level. It uses a Queue data structure to keep track of the nodes to be visited next.

BFS is particularly useful for finding the shortest path in an unweighted graph, as it explores nodes in order of their distance from the source.

### Step-by-Step Process:
1. **Initialize:** Create an empty queue and a set (or array) to keep track of visited nodes.
2. **Start:** Mark the source node as visited and enqueue it.
3. **Loop:** While the queue is not empty:
   - Dequeue a node 'v' from the front of the queue.
   - For each neighbor 'w' of 'v' that has not been visited:
     - Mark 'w' as visited.
     - Enqueue 'w'.
4. **Repeat:** Continue this process until the queue is empty.
5. **Termination:** The algorithm finishes when all reachable nodes from the source have been visited.

### Key Characteristics:
- **Queue-Based:** It uses a First-In-First-Out (FIFO) queue to manage the order of exploration.
- **Shortest Path:** In an unweighted graph, BFS is guaranteed to find the shortest path (in terms of the number of edges) from the source to any other reachable node.
- **Level-by-Level:** It explores all nodes at distance 'k' before moving to nodes at distance 'k+1'.
- **Completeness:** If a path exists between the source and a target node, BFS will eventually find it.

### Complexity Analysis:
- **Time Complexity:** O(V + E) - We visit every vertex once and check every edge once (where V is the number of vertices and E is the number of edges).
- **Space Complexity:** O(V) - In the worst case, we might need to store all vertices in the queue and the visited set.

### Real-world Applications:
- **Social Networks:** Finding people within a certain distance (e.g., "friends of friends") or finding the shortest connection between two users.
- **GPS and Maps:** Finding the shortest route between two locations in a city (where all roads have roughly equal weights).
- **Web Crawling:** Search engines use BFS to crawl the web, starting from a set of seed URLs and exploring links level by level.
- **Garbage Collection:** Some garbage collection algorithms use BFS to identify all reachable objects in memory.
- **Network Broadcasting:** Efficiently sending a message to all nodes in a network.

### Common Pitfalls:**
- **Infinite Graphs:** On an infinite graph, BFS might never terminate if the target node is not reachable.
- **Memory Usage:** For graphs with a very large branching factor, the queue can become extremely large, potentially leading to memory issues.
- **Weighted Graphs:** BFS does not find the shortest path in graphs where edges have different weights. For that, Dijkstra's algorithm is required.`,
    pseudocode: `procedure BFS(Graph, source)
    Q := empty queue
    visited := empty set
    
    mark source as visited
    enqueue source into Q
    
    while Q is not empty
        v := dequeue from Q
        for each neighbor w of v
            if w is not in visited
                mark w as visited
                enqueue w into Q
            end if
        end for
    end while
end procedure`,
    complexity: { time: "O(V + E)", space: "O(V)" }
  },
  'dfs': {
    title: 'Depth-First Search (DFS)',
    description: `Depth-First Search (DFS) is a powerful graph traversal algorithm. It starts at a designated source node and explores as far as possible along each branch before backtracking. It uses a Stack data structure (often implicitly via recursion) to keep track of the nodes to be visited.

DFS is particularly useful for exploring the structure of a graph, finding cycles, and solving problems that require visiting every node.

### Step-by-Step Process:
1. **Initialize:** Create an empty stack (or use recursion) and a set (or array) to keep track of visited nodes.
2. **Start:** Mark the source node as visited and push it onto the stack.
3. **Loop:** While the stack is not empty:
   - Pop a node 'v' from the stack.
   - For each neighbor 'w' of 'v' that has not been visited:
     - Mark 'w' as visited.
     - Push 'w' onto the stack.
4. **Backtrack:** If a node has no unvisited neighbors, the algorithm naturally backtracks as it pops nodes from the stack.
5. **Repeat:** Continue this process until the stack is empty.
6. **Termination:** The algorithm finishes when all reachable nodes from the source have been visited.

### Key Characteristics:
- **Stack-Based:** It uses a Last-In-First-Out (LIFO) stack, which can be implemented explicitly or implicitly through recursion.
- **Deep Exploration:** It explores as deep as possible along a branch before moving to a different branch.
- **Pathfinding:** While it can find a path between two nodes, it is not guaranteed to find the shortest path (unlike BFS).
- **Cycle Detection:** DFS is highly effective for detecting cycles in both directed and undirected graphs.

### Complexity Analysis:
- **Time Complexity:** O(V + E) - We visit every vertex once and check every edge once (where V is the number of vertices and E is the number of edges).
- **Space Complexity:** O(V) - In the worst case, the recursion stack or explicit stack can store all vertices.

### Real-world Applications:
- **Topological Sorting:** Used in build systems (like Make or Gradle) to determine the order of tasks based on their dependencies.
- **Solving Puzzles:** Solving mazes or puzzles like Sudoku, where you explore a path until you hit a dead end and then backtrack.
- **Finding Connected Components:** Identifying separate groups of connected nodes in a large graph.
- **Cycle Detection:** Critical in compilers to detect circular dependencies in code or in operating systems to detect deadlocks.
- **Pathfinding in AI:** Used in game AI for exploring possible moves in a game tree.

### Common Pitfalls:**
- **Stack Overflow:** For very deep graphs, a recursive implementation can lead to a stack overflow error. An explicit stack is safer for such cases.
- **Infinite Loops:** In graphs with cycles, failing to track visited nodes correctly will lead to infinite loops.
- **Not for Shortest Path:** Using DFS to find the shortest path in an unweighted graph will often yield suboptimal results.`,
    pseudocode: `procedure DFS(Graph, v)
    mark v as visited
    for each neighbor w of v
        if w is not in visited
            DFS(Graph, w)
        end if
    end for
end procedure`,
    complexity: { time: "O(V + E)", space: "O(V)" }
  },
  'merge-sort': {
    title: 'Merge Sort',
    description: `Merge Sort is a highly efficient, stable, and comparison-based sorting algorithm that follows the **Divide and Conquer** paradigm. It was invented by John von Neumann in 1945 and remains one of the most respected algorithms in computer science due to its predictable performance and reliability.

The algorithm works by recursively breaking down a problem into two or more sub-problems of the same or related type, until these become simple enough to be solved directly. The solutions to the sub-problems are then combined to give a solution to the original problem.

### Step-by-Step Process:
1. **Divide:** If the array has zero or one element, it is already sorted. Otherwise, split the unsorted array into two halves at the middle point.
2. **Conquer (Recursion):** Recursively call Merge Sort on the left half and the right half. This process continues until you reach sub-arrays of size one.
3. **Combine (Merge):** Merge the two sorted halves back into a single sorted array. This is the core of the algorithm:
   - Create a temporary array to hold the merged result.
   - Use two pointers to track the current element in each half.
   - Compare the elements at the pointers and pick the smaller one to place in the temporary array.
   - Advance the pointer of the chosen element.
   - Repeat until all elements from both halves are processed.
   - Copy the merged elements back into the original array.

### Key Characteristics:
- **Stable Sort:** It preserves the relative order of elements with equal keys, which is crucial in many applications (e.g., sorting a list of people by name and then by age).
- **Predictable Performance:** Unlike Quick Sort, whose performance can degrade to O(n²) in the worst case, Merge Sort consistently performs at O(n log n).
- **Not In-place:** Standard Merge Sort requires additional memory (O(n)) to store the temporary sub-arrays during the merging process.
- **Parallelizable:** The divide-and-conquer nature makes it easy to parallelize, as different sub-arrays can be sorted on different processors simultaneously.

### Complexity Analysis:
- **Time Complexity:**
  - **Best Case:** O(n log n) - The array is always divided into halves, and merging always takes linear time.
  - **Average Case:** O(n log n) - Consistent performance across all types of input.
  - **Worst Case:** O(n log n) - Guaranteed performance even for the most difficult inputs.
- **Space Complexity:** O(n) - Required for the auxiliary arrays used during the merge step. This can be a drawback for memory-constrained systems.

### Real-world Applications:
- **External Sorting:** Ideal for sorting datasets that are too large to fit into a computer's main memory (RAM), as it can efficiently merge sorted chunks from disk.
- **Sorting Linked Lists:** It is the preferred algorithm for sorting linked lists because it can be implemented to sort them in O(n log n) time with O(1) extra space (since pointers can be rearranged).
- **Inversion Counting:** Used in problems like counting the number of inversions in an array (a measure of how far the array is from being sorted).
- **E-commerce and Databases:** Used in systems where stability and guaranteed performance are more important than minimizing memory usage.

### Common Pitfalls:**
- **Memory Usage:** The O(n) space requirement can be a significant limitation for very large datasets or on systems with limited memory.
- **Recursion Overhead:** For small arrays, the overhead of recursive calls can make Merge Sort slower than simpler algorithms like Insertion Sort.`,
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    pseudocode: `procedure mergeSort(A: list)
    if length(A) <= 1
        return A
    
    mid := length(A) / 2
    left := mergeSort(A[0...mid-1])
    right := mergeSort(A[mid...n-1])
    
    return merge(left, right)
end procedure

procedure merge(left, right)
    result := empty list
    while left and right are not empty
        if left[0] <= right[0]
            append left[0] to result
            remove left[0] from left
        else
            append right[0] to result
            remove right[0] from right
    append remaining elements of left and right to result
    return result
end procedure`,
  },
  'insertion-sort': {
    title: 'Insertion Sort',
    description: `Insertion Sort is a simple, intuitive, and efficient sorting algorithm for small datasets or nearly sorted arrays. It builds the final sorted array one item at a time, much like the way you might sort a hand of playing cards.

The algorithm virtually splits the input array into two parts:
1. The **sorted portion**, which starts with the first element.
2. The **unsorted portion**, which contains the remaining elements to be processed.

### Step-by-Step Process:
1. **Initial State:** Assume the first element (index 0) is already sorted.
2. **Pick a Key:** Select the next element from the unsorted portion (starting from index 1). This is called the 'key'.
3. **Compare and Shift:** Compare the key with the elements in the sorted portion (to its left), moving from right to left.
4. **Shift Elements:** If an element in the sorted portion is greater than the key, shift that element one position to the right to make room for the key.
5. **Insert:** Once the correct position is found (where the element to the left is smaller than or equal to the key, or the beginning of the array is reached), insert the key into that position.
6. **Repeat:** Repeat steps 2-5 for all remaining elements in the unsorted portion until the entire array is sorted.

### Key Characteristics:
- **Stable Sort:** It preserves the relative order of elements with equal keys, making it a stable sorting algorithm.
- **In-place Sorting:** It requires only a constant amount of extra memory space (O(1)), as it sorts the array by shifting elements within the original structure.
- **Adaptive:** It is highly efficient for datasets that are already substantially sorted. In the best case (already sorted), it performs only n-1 comparisons.
- **Online Algorithm:** It can sort a list as it receives it, making it useful for data streams.

### Complexity Analysis:
- **Time Complexity:**
  - **Best Case:** O(n) - Occurs when the array is already sorted. The inner loop never executes.
  - **Average Case:** O(n²) - On average, it performs n(n-1)/4 comparisons and shifts.
  - **Worst Case:** O(n²) - Occurs when the array is sorted in reverse order. Every element must be compared and shifted across the entire sorted portion.
- **Space Complexity:** O(1) - Only a few auxiliary variables are used for the key and indices.

### Real-world Applications:
- **Small Data Sets:** Its simplicity and low overhead make it faster than more complex algorithms like Quick Sort for very small arrays (typically less than 10-20 elements).
- **Nearly Sorted Data:** It's the algorithm of choice when the data is already mostly sorted, as it runs in near-linear time.
- **Hybrid Algorithms:** Many high-performance sorting libraries (like Timsort used in Python and Java, or Introsort used in C++) use Insertion Sort as a base case for small sub-arrays.
- **Online Sorting:** Useful in scenarios where data is arriving one by one and needs to be kept in sorted order at all times.

### Common Pitfalls:**
- **Inefficiency on Large Data:** Like other O(n²) algorithms, it becomes prohibitively slow as the number of elements grows.
- **Extensive Shifting:** While it performs fewer comparisons than Bubble Sort on average, it can involve a lot of element shifting, which might be expensive depending on the data type.`,
    complexity: { time: 'O(n²)', space: 'O(1)' },
    pseudocode: `procedure insertionSort(A: list of sortable items)
    n := length(A)
    for i := 1 to n - 1
        key := A[i]
        j := i - 1
        while j >= 0 and A[j] > key
            A[j + 1] := A[j]
            j := j - 1
        A[j + 1] := key
end procedure`,
  },
  'two-sum': {
    title: 'Two Sum',
    description: `The Two Sum problem is a classic algorithmic challenge that asks to find two numbers in an array that add up to a specific target value. It is often used to demonstrate the trade-off between time and space complexity.

### Approaches:
1. **Brute Force:** Check every possible pair of numbers. This is simple but inefficient for large arrays.
2. **Sorting + Two Pointers:** Sort the array first, then use two pointers (one at the beginning and one at the end) to find the pair. This is efficient but modifies the original array order.
3. **Hash Map (Optimal):** Use a hash map to store the elements visited so far. For each element 'x', check if 'target - x' exists in the map. This provides the best time complexity.

### Step-by-Step Process (Hash Map):
1. **Initialize:** Create an empty hash map to store values and their indices.
2. **Iterate:** Loop through the array from left to right.
3. **Calculate Complement:** For each element 'nums[i]', calculate the required complement: 'complement = target - nums[i]'.
4. **Check Map:** If the complement exists in the hash map, you've found the pair. Return the indices.
5. **Update Map:** If not found, add the current element and its index to the map: 'map[nums[i]] = i'.
6. **Repeat:** Continue until the end of the array.

### Complexity Analysis:
- **Time Complexity:** O(n) - We traverse the array once, and hash map operations (insert/lookup) are O(1) on average.
- **Space Complexity:** O(n) - In the worst case, we store all 'n' elements in the hash map.`,
    complexity: { time: 'O(n)', space: 'O(n)' },
    pseudocode: `procedure twoSum(nums, target)
    map := empty hash map
    for i from 0 to length(nums) - 1
        complement := target - nums[i]
        if map contains complement
            return [map[complement], i]
        map[nums[i]] := i
    return []
end procedure`,
  },
  'dutch-flag': {
    title: 'Dutch National Flag',
    description: `The Dutch National Flag algorithm, designed by Edsger Dijkstra, is used to sort an array containing three distinct values (typically 0, 1, and 2) in a single pass. It's a variation of the 3-way partitioning used in Quick Sort.

### Step-by-Step Process:
1. **Initialize:** Use three pointers: 'low' (start), 'mid' (start), and 'high' (end).
2. **Iterate:** While 'mid' <= 'high':
   - **Case 0:** If 'nums[mid]' is 0, swap 'nums[low]' and 'nums[mid]', then increment both 'low' and 'mid'.
   - **Case 1:** If 'nums[mid]' is 1, just increment 'mid'.
   - **Case 2:** If 'nums[mid]' is 2, swap 'nums[mid]' and 'nums[high]', then decrement 'high'. (Do not increment 'mid' yet, as the swapped value needs to be checked).
3. **Result:** The array will be partitioned into three sections: [0s], [1s], and [2s].

### Complexity Analysis:
- **Time Complexity:** O(n) - Each element is visited at most once.
- **Space Complexity:** O(1) - Sorting is done in-place using only three pointers.`,
    complexity: { time: 'O(n)', space: 'O(1)' },
    pseudocode: `procedure dutchNationalFlag(nums)
    low := 0, mid := 0, high := length(nums) - 1
    while mid <= high
        if nums[mid] == 0
            swap(nums[low], nums[mid])
            low++, mid++
        else if nums[mid] == 1
            mid++
        else
            swap(nums[mid], nums[high])
            high--
end procedure`,
  },
  'sliding-window-max': {
    title: 'Sliding Window Maximum',
    description: `The Sliding Window Maximum problem involves finding the maximum value in every contiguous sub-array of size 'k' as the window slides from left to right across the main array.

### Approaches:
1. **Brute Force:** For each window, find the maximum. This is O(n*k).
2. **Deque (Optimal):** Use a double-ended queue (deque) to store indices of elements in the current window. The deque will maintain elements in decreasing order of their values.

### Step-by-Step Process (Deque):
1. **Initialize:** Create an empty deque and an empty result array.
2. **Iterate:** For each index 'i' in the array:
   - **Remove Out-of-Bounds:** If the element at the front of the deque is outside the current window (index < i - k + 1), remove it.
   - **Maintain Order:** While the deque is not empty and the current element 'nums[i]' is greater than the element at the back of the deque, remove the back element.
   - **Add Current:** Add the current index 'i' to the back of the deque.
   - **Store Result:** Once the first window is complete (i >= k - 1), the element at the front of the deque is the maximum for the current window. Add it to the result.

### Complexity Analysis:
- **Time Complexity:** O(n) - Each element is added and removed from the deque at most once.
- **Space Complexity:** O(k) - The deque stores at most 'k' indices.`,
    complexity: { time: 'O(n)', space: 'O(k)' },
    pseudocode: `procedure slidingWindowMax(nums, k)
    deque := empty double-ended queue
    result := []
    for i from 0 to length(nums) - 1
        if not deque.isEmpty() and deque.front() < i - k + 1
            deque.popFront()
        while not deque.isEmpty() and nums[deque.back()] < nums[i]
            deque.popBack()
        deque.pushBack(i)
        if i >= k - 1
            result.push(nums[deque.front()])
    return result
end procedure`,
  },
  'prefix-sum': {
    title: 'Prefix Sum',
    description: `Prefix Sum is a technique used to pre-calculate the cumulative sum of an array, allowing for constant-time range sum queries.

### Step-by-Step Process:
1. **Initialize:** Create a new array 'prefix' of the same size as the input array 'nums'.
2. **Calculate:**
   - 'prefix[0] = nums[0]'
   - For 'i' from 1 to n-1: 'prefix[i] = prefix[i-1] + nums[i]'
3. **Query:** To find the sum of elements from index 'L' to 'R':
   - If 'L == 0', the sum is 'prefix[R]'.
   - Otherwise, the sum is 'prefix[R] - prefix[L-1]'.

### Complexity Analysis:
- **Preprocessing Time:** O(n) - One pass to build the prefix sum array.
- **Query Time:** O(1) - Constant time subtraction.
- **Space Complexity:** O(n) - To store the prefix sum array.`,
    complexity: { time: 'O(n) pre, O(1) query', space: 'O(n)' },
    pseudocode: `procedure buildPrefixSum(nums)
    prefix := array of size length(nums)
    prefix[0] := nums[0]
    for i from 1 to length(nums) - 1
        prefix[i] := prefix[i-1] + nums[i]
    return prefix
end procedure

procedure querySum(prefix, L, R)
    if L == 0 return prefix[R]
    return prefix[R] - prefix[L-1]
end procedure`,
  },
  'max-heapify': {
    title: 'Max Heapify',
    description: 'Maintains the max-heap property by floating down an element that is smaller than its children.',
    complexity: { time: 'O(log n)', space: 'O(log n)' },
    pseudocode: `maxHeapify(A, i):
  l = left(i), r = right(i)
  if l <= size and A[l] > A[i]: largest = l
  else: largest = i
  if r <= size and A[r] > A[largest]: largest = r
  if largest != i:
    swap(A[i], A[largest])
    maxHeapify(A, largest)`,
  },
  'build-max-heap': {
    title: 'Build Max Heap',
    description: `Build Max Heap is the process of transforming an unsorted array into a max heap. It works by calling 'maxHeapify' on all non-leaf nodes in reverse order.

### Step-by-Step Process:
1. **Identify Non-Leaf Nodes:** In a complete binary tree represented as an array, non-leaf nodes are from index 'floor(n/2) - 1' down to 0.
2. **Iterate:** For each non-leaf node 'i':
   - Call 'maxHeapify(A, i)'.
3. **Result:** The array now satisfies the max-heap property.

### Complexity Analysis:
- **Time Complexity:** O(n) - Although each 'maxHeapify' call is O(log n), the total time is linear because most nodes are near the bottom of the tree.
- **Space Complexity:** O(log n) due to recursion in 'maxHeapify'.`,
    complexity: { time: 'O(n)', space: 'O(log n)' },
    pseudocode: `procedure buildMaxHeap(A)
    n := length(A)
    for i from floor(n/2) - 1 down to 0
        maxHeapify(A, i)
end procedure`,
  },
  'kruskals': {
    title: "Kruskal's MST",
    description: `Kruskal's algorithm is a greedy algorithm that finds a Minimum Spanning Tree (MST) for a connected weighted graph. It works by sorting all edges and adding them to the MST as long as they don't form a cycle.

### Step-by-Step Process:
1. **Sort Edges:** Sort all edges in the graph in non-decreasing order of their weight.
2. **Initialize:** Create a disjoint-set (Union-Find) data structure to keep track of connected components.
3. **Iterate:** For each sorted edge '(u, v)':
   - If 'u' and 'v' are in different components (find(u) != find(v)):
     - Add the edge to the MST.
     - Union the components of 'u' and 'v'.
4. **Result:** The set of selected edges forms the MST.

### Complexity Analysis:
- **Time Complexity:** O(E log E) or O(E log V) - Due to sorting the edges.
- **Space Complexity:** O(V + E) - To store the graph and the disjoint-set.`,
    complexity: { time: 'O(E log E)', space: 'O(V + E)' },
    pseudocode: `procedure kruskals(graph)
    MST := empty set
    sort all edges in graph by weight
    disjointSet := createSet(graph.vertices)
    for each edge (u, v) in sorted edges
        if find(disjointSet, u) != find(disjointSet, v)
            MST.add(edge)
            union(disjointSet, u, v)
    return MST
end procedure`,
  },
  'palindrome-check': {
    title: 'Palindrome Check',
    description: `A palindrome is a string that reads the same forwards and backwards. Checking for a palindrome is a common string manipulation task.

### Step-by-Step Process:
1. **Initialize:** Use two pointers: 'left' at the beginning and 'right' at the end of the string.
2. **Compare:** While 'left < right':
   - If 's[left] != s[right]', it's not a palindrome. Return false.
   - Increment 'left' and decrement 'right'.
3. **Result:** If the loop finishes, it's a palindrome. Return true.

### Complexity Analysis:
- **Time Complexity:** O(n) - We visit each character at most once.
- **Space Complexity:** O(1) - Constant extra space.`,
    complexity: { time: 'O(n)', space: 'O(1)' },
    pseudocode: `procedure isPalindrome(s)
    left := 0, right := length(s) - 1
    while left < right
        if s[left] != s[right] return false
        left++, right--
    return true
end procedure`,
  },
  'spiral': {
    title: 'Spiral Traversal',
    description: `Spiral traversal visits all elements of a 2D matrix in a spiral order, starting from the top-left corner and moving inwards.

### Step-by-Step Process:
1. **Initialize Boundaries:** Define 'top', 'bottom', 'left', and 'right' boundaries.
2. **Iterate:** While 'top <= bottom' and 'left <= right':
   - Traverse from 'left' to 'right' along the 'top' row. Increment 'top'.
   - Traverse from 'top' to 'bottom' along the 'right' column. Decrement 'right'.
   - If 'top <= bottom', traverse from 'right' to 'left' along the 'bottom' row. Decrement 'bottom'.
   - If 'left <= right', traverse from 'bottom' to 'top' along the 'left' column. Increment 'left'.

### Complexity Analysis:
- **Time Complexity:** O(m*n) - Every element is visited once.
- **Space Complexity:** O(1) - Excluding the result array.`,
    complexity: { time: 'O(m*n)', space: 'O(1)' },
    pseudocode: `procedure spiralOrder(matrix)
    top := 0, bottom := rows - 1
    left := 0, right := cols - 1
    while top <= bottom and left <= right
        for i from left to right: visit(matrix[top][i])
        top++
        for i from top to bottom: visit(matrix[i][right])
        right--
        if top <= bottom
            for i from right down to left: visit(matrix[bottom][i])
            bottom--
        if left <= right
            for i from bottom down to top: visit(matrix[i][left])
            left++
end procedure`,
  },
  'matrix-bfs': {
    title: 'Matrix BFS',
    description: `Breadth-First Search (BFS) on a matrix is often used to find the shortest path in a grid or to explore connected components.

### Step-by-Step Process:
1. **Initialize:** Create a queue and enqueue the starting cell '(r, c)'. Mark it as visited.
2. **Iterate:** While the queue is not empty:
   - Dequeue a cell.
   - For each of its 4 neighbors (up, down, left, right):
     - If the neighbor is within bounds and not visited:
       - Enqueue the neighbor and mark it as visited.

### Complexity Analysis:
- **Time Complexity:** O(m*n)
- **Space Complexity:** O(m*n)`,
    complexity: { time: 'O(m*n)', space: 'O(m*n)' },
    pseudocode: `procedure matrixBFS(matrix, startR, startC)
    queue := empty queue
    queue.enqueue((startR, startC))
    visited[startR][startC] := true
    while not queue.isEmpty()
        (r, c) := queue.dequeue()
        for each neighbor (nr, nc) of (r, c)
            if withinBounds(nr, nc) and not visited[nr][nc]
                visited[nr][nc] := true
                queue.enqueue((nr, nc))
end procedure`,
  },
  'flood-fill': {
    title: 'Flood Fill',
    description: `Flood fill is an algorithm that determines the area connected to a given node in a multi-dimensional array. It is used in the "bucket" fill tool of paint programs.

### Step-by-Step Process:
1. **Check:** If the current cell is not the target color or is already the new color, return.
2. **Fill:** Change the color of the current cell to the new color.
3. **Recurse:** Call flood fill on all 4 neighbors.

### Complexity Analysis:
- **Time Complexity:** O(m*n)
- **Space Complexity:** O(m*n) due to recursion stack.`,
    complexity: { time: 'O(m*n)', space: 'O(m*n)' },
    pseudocode: `procedure floodFill(r, c, oldColor, newColor)
    if not withinBounds(r, c) or matrix[r][c] != oldColor return
    matrix[r][c] := newColor
    floodFill(r+1, c, oldColor, newColor)
    floodFill(r-1, c, oldColor, newColor)
    floodFill(r, c+1, oldColor, newColor)
    floodFill(r, c-1, oldColor, newColor)
end procedure`,
  },
  'matrix-dfs': {
    title: 'Matrix DFS',
    description: `Depth-First Search (DFS) on a matrix is used to explore as far as possible along each branch before backtracking. It's commonly used for pathfinding and connected component analysis in grids.

### Step-by-Step Process:
1. **Initialize:** Start from a given cell '(r, c)'.
2. **Visit:** Mark the current cell as visited.
3. **Explore:** For each of its 4 neighbors (up, down, left, right):
   - If the neighbor is within bounds and not visited:
     - Recursively call DFS for that neighbor.

### Complexity Analysis:
- **Time Complexity:** O(m*n) - Each cell is visited once.
- **Space Complexity:** O(m*n) - In the worst case, the recursion stack can go up to m*n.`,
    complexity: { time: 'O(m*n)', space: 'O(m*n)' },
    pseudocode: `procedure matrixDFS(matrix, r, c, visited)
    if not withinBounds(r, c) or visited[r][c]
        return
    
    visit(matrix[r][c])
    visited[r][c] := true
    
    for each neighbor (nr, nc) of (r, c)
        matrixDFS(matrix, nr, nc, visited)
end procedure`,
  },
  'rotate-matrix': {
    title: 'Rotate Matrix',
    description: `Rotating a square matrix by 90 degrees clockwise is a common image processing and data manipulation task. An efficient in-place approach involves two steps: transposing the matrix and then reversing each row.

### Step-by-Step Process:
1. **Transpose:** Swap elements across the main diagonal (matrix[i][j] with matrix[j][i]).
2. **Reverse Rows:** Reverse the elements in each row of the transposed matrix.

### Key Characteristics:
- **In-place:** The rotation is performed without using extra space for another matrix.
- **Square Matrix:** This specific algorithm is designed for n x n matrices.

### Complexity Analysis:
- **Time Complexity:** O(n²) - We visit each element twice (once for transpose, once for reverse).
- **Space Complexity:** O(1) - No extra space is used.`,
    complexity: { time: 'O(n²)', space: 'O(1)' },
    pseudocode: `procedure rotateMatrix(matrix)
    n := matrix.length
    
    // Step 1: Transpose
    for i from 0 to n-1
        for j from i to n-1
            swap(matrix[i][j], matrix[j][i])
            
    // Step 2: Reverse each row
    for i from 0 to n-1
        reverse(matrix[i])
end procedure`,
  },
  'is-power-of-two': {
    title: 'Is Power of Two',
    description: `Checking if a number is a power of two can be done efficiently using bitwise operations. A power of two in binary has exactly one bit set.

### Technique:
The expression 'n & (n - 1)' will be 0 if and only if 'n' is a power of two (and 'n > 0').

### Complexity Analysis:
- **Time Complexity:** O(1)
- **Space Complexity:** O(1)`,
    complexity: { time: 'O(1)', space: 'O(1)' },
    pseudocode: `procedure isPowerOfTwo(n)
    return n > 0 and (n & (n - 1)) == 0
end procedure`,
  },
  'count-set-bits': {
    title: 'Count Set Bits',
    description: 'Counts the number of 1s in the binary representation of an integer using Brian Kernighan’s Algorithm.',
    complexity: { time: 'O(log n)', space: 'O(1)' },
    pseudocode: `countSetBits(n):
  count = 0
  while n > 0:
    n = n & (n - 1)
    count++
  return count`,
  },
  'reverse-string': {
    title: 'Reverse String',
    description: 'Reverses a string in-place using two pointers.',
    complexity: { time: 'O(n)', space: 'O(1)' },
    pseudocode: `reverseString(s):
  left = 0, right = s.length - 1
  while left < right:
    swap(s[left], s[right])
    left++, right--`,
  },
  'fractional-knapsack': {
    title: 'Fractional Knapsack',
    description: 'A greedy algorithm to solve the knapsack problem where items can be broken into smaller pieces.',
    complexity: { time: 'O(n log n)', space: 'O(1)' },
    pseudocode: `fractionalKnapsack(W, items):
  sort items by value/weight ratio
  totalValue = 0
  for item in items:
    if W >= item.weight:
      W -= item.weight
      totalValue += item.value
    else:
      totalValue += item.value * (W / item.weight)
      break
  return totalValue`,
  },
  'knapsack-01': {
    title: '0/1 Knapsack',
    description: 'A dynamic programming problem where each item can either be taken or left (0 or 1).',
    complexity: { time: 'O(n*W)', space: 'O(n*W)' },
    pseudocode: `knapsack01(W, weights, values, n):
  K[n+1][W+1]
  for i from 0 to n:
    for w from 0 to W:
      if i == 0 or w == 0: K[i][w] = 0
      else if weights[i-1] <= w:
        K[i][w] = max(values[i-1] + K[i-1][w-weights[i-1]], K[i-1][w])
      else: K[i][w] = K[i-1][w]
  return K[n][W]`,
  },
  'activity-selection': {
    title: 'Activity Selection',
    description: 'A greedy algorithm to select the maximum number of activities that don\'t overlap.',
    complexity: { time: 'O(n log n)', space: 'O(1)' },
    pseudocode: `activitySelection(start, finish):
  sort activities by finish time
  selected = [activities[0]]
  lastFinish = activities[0].finish
  for i from 1 to n-1:
    if activities[i].start >= lastFinish:
      selected.push(activities[i])
      lastFinish = activities[i].finish
  return selected`,
  },
  'stack-ops': {
    title: 'Stack Operations',
    description: `A Stack is a linear data structure that follows the **Last In, First Out (LIFO)** principle. This means that the last element added to the stack will be the first one to be removed. It can be visualized as a vertical container where elements are stacked on top of each other.

Think of a stack of plates: you add a new plate to the top, and when you need a plate, you take the one from the top. You cannot easily access a plate in the middle without first removing the ones above it.

### Primary Operations:
1. **Push:** Adds an element to the top of the stack. If the stack has a fixed size and is full, attempting to push results in a **Stack Overflow**.
2. **Pop:** Removes and returns the top element of the stack. If the stack is empty, attempting to pop results in a **Stack Underflow**.
3. **Peek/Top:** Returns the value of the top element without removing it from the stack.
4. **isEmpty:** Returns true if the stack contains no elements, false otherwise.
5. **isFull:** Returns true if the stack has reached its maximum capacity (for static implementations).

### Key Characteristics:
- **LIFO Structure:** The most recently added item is the first to be processed.
- **Single Access Point:** All insertions and deletions occur at one end, called the 'top'.
- **Restricted Access:** Elements below the top cannot be accessed directly; they must be "popped" to be reached.
- **Implementation:** Can be implemented using an array (fixed size) or a linked list (dynamic size).

### Complexity Analysis:
- **Time Complexity:**
  - **Push:** O(1) - Adding an element to the top is a constant time operation.
  - **Pop:** O(1) - Removing the top element is a constant time operation.
  - **Peek:** O(1) - Accessing the top element is a constant time operation.
  - **Search:** O(n) - In the worst case, you must pop all elements to find a specific value.
- **Space Complexity:** O(n) - To store 'n' elements in the stack.

### Real-world Applications:
- **Function Call Management:** The "Call Stack" in programming languages keeps track of active functions and their local variables.
- **Undo/Redo Mechanisms:** Applications like text editors use stacks to store the history of user actions.
- **Expression Parsing:** Compilers use stacks to evaluate mathematical expressions (Infix to Postfix conversion).
- **Backtracking Algorithms:** Used in pathfinding (DFS) and solving puzzles like the "Towers of Hanoi".
- **Browser History:** The "Back" button in web browsers uses a stack to store the URLs of visited pages.

### Common Pitfalls:**
- **Stack Overflow:** Forgetting to define a base case in recursion or pushing too many elements into a fixed-size stack.
- **Stack Underflow:** Attempting to pop from an empty stack without checking 'isEmpty' first.
- **Memory Management:** In manual memory management languages, failing to free memory when popping from a linked-list-based stack.`,
    complexity: { time: 'O(1)', space: 'O(n)' },
    pseudocode: `procedure push(stack, value)
    if isFull(stack)
        throw StackOverflow
    top := top + 1
    stack[top] := value
end procedure

procedure pop(stack)
    if isEmpty(stack)
        throw StackUnderflow
    value := stack[top]
    top := top - 1
    return value
end procedure`,
  },
  'queue-ops': {
    title: 'Queue Operations',
    description: `A Queue is a linear data structure that follows the **First In, First Out (FIFO)** principle. This means that the first element added to the queue will be the first one to be removed. It can be visualized as a horizontal line or a pipe.

Think of a line of people waiting for a bus: the person who arrived first is the first one to get on the bus. New people join the line at the back, and people leave the line from the front.

### Primary Operations:
1. **Enqueue:** Adds an element to the rear (end) of the queue. If the queue is full, this results in a **Queue Overflow**.
2. **Dequeue:** Removes and returns the front element of the queue. If the queue is empty, this results in a **Queue Underflow**.
3. **Front/Peek:** Returns the front element without removing it.
4. **Rear:** Returns the last element added without removing it.
5. **isEmpty:** Returns true if the queue is empty, false otherwise.

### Key Characteristics:
- **FIFO Structure:** The oldest item in the queue is the first to be processed.
- **Two Access Points:** Insertions happen at the 'rear', and deletions happen at the 'front'.
- **Fairness:** It ensures that elements are processed in the exact order they arrived.
- **Implementation:** Can be implemented using an array (often a circular array to save space) or a linked list.

### Complexity Analysis:
- **Time Complexity:**
  - **Enqueue:** O(1) - Adding an element to the rear is a constant time operation.
  - **Dequeue:** O(1) - Removing the front element is a constant time operation.
  - **Peek:** O(1) - Accessing the front element is a constant time operation.
  - **Search:** O(n) - In the worst case, you must traverse the entire queue to find a value.
- **Space Complexity:** O(n) - To store 'n' elements in the queue.

### Real-world Applications:
- **Task Scheduling:** Operating systems use queues to manage processes waiting for CPU time or I/O devices.
- **Data Buffering:** Handling asynchronous data transfers (e.g., IO buffers, printer spooling).
- **Breadth-First Search (BFS):** Used in graph algorithms to explore nodes level by level.
- **Message Queues:** Facilitating communication between different parts of a distributed system (e.g., RabbitMQ, Kafka).
- **Call Center Systems:** Managing incoming calls in the order they are received.

### Common Pitfalls:**
- **Queue Overflow/Underflow:** Similar to stacks, failing to check the state of the queue before enqueueing or dequeueing.
- **Inefficient Array Implementation:** In a simple array implementation, dequeueing requires shifting all elements, making it O(n). A circular array or linked list is preferred for O(1) performance.
- **Priority Neglect:** Standard queues don't account for priority; for that, a Priority Queue (often implemented with a Heap) is needed.`,
    complexity: { time: 'O(1)', space: 'O(n)' },
    pseudocode: `procedure enqueue(queue, value)
    if isFull(queue)
        throw QueueOverflow
    rear := (rear + 1) % size
    queue[rear] := value
    count := count + 1
end procedure

procedure dequeue(queue)
    if isEmpty(queue)
        throw QueueUnderflow
    value := queue[front]
    front := (front + 1) % size
    count := count - 1
    return value
end procedure`,
  },
  'reverse-ll': {
    title: 'Reverse Linked List',
    description: `Reversing a linked list is a fundamental operation that involves changing the direction of the pointers in a singly linked list so that the last node becomes the first and the first node becomes the last.

This is typically done iteratively or recursively by reassigning the 'next' pointers of each node.

### Step-by-Step Process (Iterative):
1. **Initialize:** Create three pointers: 'prev' (initially null), 'current' (initially the head of the list), and 'next' (initially null).
2. **Loop:** While 'current' is not null:
   - Store the next node: 'next = current.next'.
   - Reverse the pointer: 'current.next = prev'.
   - Move 'prev' forward: 'prev = current'.
   - Move 'current' forward: 'current = next'.
3. **Update Head:** After the loop, 'prev' will be pointing to the new head of the reversed list. Return 'prev'.

### Step-by-Step Process (Recursive):
1. **Base Case:** If the list is empty or has only one node, it's already reversed. Return the head.
2. **Recursive Call:** Recursively reverse the rest of the list starting from 'head.next'.
3. **Reassign Pointers:** Set 'head.next.next = head' and 'head.next = null'.
4. **Return New Head:** Return the head of the reversed portion.

### Key Characteristics:
- **In-place:** The iterative approach reverses the list in place, requiring only O(1) extra space.
- **Pointer Manipulation:** The core of the algorithm is correctly updating the 'next' pointers without losing access to the rest of the list.
- **Linear Time:** Both iterative and recursive approaches visit each node exactly once.

### Complexity Analysis:
- **Time Complexity:** O(n) - We traverse the entire list once.
- **Space Complexity:**
  - **Iterative:** O(1) - Only a few extra pointers are used.
  - **Recursive:** O(n) - Due to the recursion stack depth.

### Real-world Applications:
- **Data Reversal:** Reversing the order of elements in a data stream or a list of tasks.
- **Palindrome Checking:** Reversing the second half of a linked list to check if it's a palindrome.
- **Algorithm Building Block:** Used in more complex linked list problems, such as reversing nodes in k-groups.
- **Undo Operations:** In some specific data structures, reversing a sequence of operations can be used for undo functionality.

### Common Pitfalls:**
- **Losing the Rest of the List:** Forgetting to store 'current.next' before reassigning it will break the list.
- **Null Pointer Exceptions:** Failing to handle empty lists or lists with a single node correctly.
- **Infinite Loops:** Incorrectly updating pointers can lead to cycles in the linked list.
- **Recursive Stack Overflow:** For extremely long linked lists, the recursive approach might exceed the stack limit.`,
    complexity: { time: 'O(n)', space: 'O(1)' },
    pseudocode: `procedure reverseLinkedList(head)
    prev := null
    current := head
    while current is not null
        next := current.next
        current.next := prev
        prev := current
        current := next
    end while
    return prev
end procedure`,
  },
  'middle-ll': {
    title: 'Middle of Linked List',
    description: `Finding the middle of a linked list is a common problem that can be solved efficiently using the **Two-Pointer (Slow and Fast)** approach, also known as **Tortoise and Hare** algorithm.

This technique is particularly useful because it allows finding the middle in a single pass without needing to know the total length of the list beforehand.

### Step-by-Step Process:
1. **Initialize:** Start with two pointers, 'slow' and 'fast', both pointing to the head of the linked list.
2. **Loop:** While 'fast' is not null and 'fast.next' is not null:
   - Move 'slow' one step forward: 'slow = slow.next'.
   - Move 'fast' two steps forward: 'fast = fast.next.next'.
3. **Result:** When the loop terminates, the 'slow' pointer will be at the middle of the linked list.
   - For a list with an odd number of nodes, 'slow' points exactly to the middle node.
   - For a list with an even number of nodes, 'slow' points to the second of the two middle nodes (depending on the implementation).

### Key Characteristics:
- **Single Pass:** The algorithm finds the middle in one traversal of the list.
- **No Length Calculation:** Unlike the naive approach, it doesn't require a first pass to count the nodes.
- **Space Efficiency:** It uses only two extra pointers, regardless of the list size.
- **Robustness:** Works correctly for empty lists, single-node lists, and lists of any length.

### Complexity Analysis:
- **Time Complexity:** O(n) - We traverse the list once. Although 'fast' moves twice as fast, the total number of operations is proportional to the number of nodes.
- **Space Complexity:** O(1) - Only two pointer variables are used.

### Real-world Applications:
- **Palindrome Checking:** Finding the middle is the first step in checking if a linked list is a palindrome (the second half is then reversed and compared).
- **Merge Sort on Linked Lists:** The middle node is used to divide the list into two halves for the divide-and-conquer step.
- **Cycle Detection:** The same slow and fast pointer logic is used in Floyd's Cycle-Finding Algorithm to detect if a linked list has a loop.
- **Data Partitioning:** Splitting a list for parallel processing or distributed storage.

### Common Pitfalls:**
- **Null Pointer Exceptions:** Forgetting to check 'fast.next' before accessing 'fast.next.next' will cause a crash on lists with an even number of nodes or very short lists.
- **Even Length Handling:** Depending on the requirement, you might need the first middle node instead of the second for even-length lists. This requires a slight adjustment to the loop condition or initial pointer positions.
- **Empty List:** Ensure the algorithm handles a null head pointer gracefully.`,
    complexity: { time: 'O(n)', space: 'O(1)' },
    pseudocode: `procedure findMiddle(head)
    if head is null
        return null
    
    slow := head
    fast := head
    
    while fast is not null and fast.next is not null
        slow := slow.next
        fast := fast.next.next
    end while
    
    return slow
end procedure`,
  },
  'factorial': {
    title: 'Factorial (Recursive)',
    description: `The factorial of a non-negative integer 'n', denoted by n!, is the product of all positive integers less than or equal to n. The recursive definition is a classic example used to demonstrate the power and simplicity of recursion in computer science.

The mathematical definition is:
- 0! = 1 (Base Case)
- n! = n * (n - 1)! for n > 0 (Recursive Step)

### Step-by-Step Process:
1. **Identify the Base Case:** The simplest version of the problem is when n is 0 or 1. In these cases, the factorial is 1.
2. **Define the Recursive Step:** For any n > 1, the problem can be broken down into n multiplied by the factorial of (n-1).
3. **Execution Flow:**
   - The function calls itself with a smaller value (n-1).
   - This continues until the base case (n=1) is reached.
   - The results are then multiplied as the recursion "unwinds" back up the call stack.

### Key Characteristics:
- **Divide and Conquer:** It breaks the problem into a smaller sub-problem of the same type.
- **Call Stack Usage:** Each recursive call adds a new frame to the system's call stack.
- **Direct Implementation:** The code directly mirrors the mathematical definition.

### Complexity Analysis:
- **Time Complexity:** O(n) - There are exactly 'n' recursive calls, each performing a constant time multiplication.
- **Space Complexity:** O(n) - The depth of the recursion stack is 'n', meaning 'n' function calls are stored in memory simultaneously.

### Real-world Applications:
- **Combinatorics:** Calculating permutations and combinations (e.g., nPr, nCr).
- **Probability Theory:** Used in various probability distributions and statistical calculations.
- **Mathematical Series:** Many mathematical series and Taylor expansions involve factorials.
- **Algorithm Analysis:** Used in analyzing the complexity of certain algorithms, especially those involving permutations.

### Common Pitfalls:**
- **Missing Base Case:** Forgetting the base case will lead to infinite recursion and a stack overflow error.
- **Negative Input:** Factorial is only defined for non-negative integers. Passing a negative number without a check will cause infinite recursion.
- **Integer Overflow:** Factorials grow extremely fast (e.g., 13! exceeds the limit of a 32-bit signed integer). Large values of 'n' require special handling or arbitrary-precision integers.
- **Stack Overflow:** For very large 'n', the recursion depth might exceed the system's stack limit, even if the result fits in memory. An iterative approach is more space-efficient for large 'n'.`,
    complexity: { time: 'O(n)', space: 'O(n)' },
    pseudocode: `procedure factorial(n)
    if n is 0 or n is 1
        return 1
    else
        return n * factorial(n - 1)
    end if
end procedure`,
  },
  'fibonacci': {
    title: 'Fibonacci (Recursive)',
    description: `The Fibonacci sequence is a series of numbers where each number is the sum of the two preceding ones, starting from 0 and 1. The sequence begins: 0, 1, 1, 2, 3, 5, 8, 13, 21, ...

The recursive definition is:
- F(0) = 0 (Base Case)
- F(1) = 1 (Base Case)
- F(n) = F(n-1) + F(n-2) for n > 1 (Recursive Step)

### Step-by-Step Process:
1. **Identify the Base Cases:** The simplest versions of the problem are when n is 0 or 1. In these cases, the Fibonacci number is n itself.
2. **Define the Recursive Step:** For any n > 1, the problem is broken down into two smaller sub-problems: F(n-1) and F(n-2).
3. **Execution Flow:**
   - The function calls itself twice for each value of n > 1.
   - This creates a binary recursion tree where each node represents a function call.
   - The results are then summed as the recursion "unwinds" back up the tree.

### Key Characteristics:
- **Exponential Growth:** The number of function calls grows exponentially with n.
- **Overlapping Sub-problems:** The same sub-problems are solved multiple times (e.g., F(n-2) is called by both F(n) and F(n-1)).
- **Inefficiency:** Without optimization (like memoization), the recursive approach is extremely slow for large n.

### Complexity Analysis:
- **Time Complexity:** O(2ⁿ) - More accurately, it's O(φⁿ) where φ is the golden ratio (approximately 1.618). This is because each call branches into two more calls.
- **Space Complexity:** O(n) - The depth of the recursion stack is 'n', meaning 'n' function calls are stored in memory at the deepest point of the recursion.

### Real-world Applications:
- **Nature and Biology:** Fibonacci numbers appear in the arrangement of leaves on a stem, the branching of trees, and the spirals of shells.
- **Computer Science Education:** A classic example for teaching recursion and identifying overlapping sub-problems.
- **Algorithm Analysis:** Used in analyzing the performance of certain algorithms and data structures (e.g., Fibonacci Heaps).
- **Financial Markets:** Fibonacci retracement levels are used in technical analysis to predict potential support and resistance levels.

### Common Pitfalls:**
- **Exponential Time:** The naive recursive implementation is unusable for n > 40-50 due to the massive number of redundant calculations.
- **Stack Overflow:** For very large n, the recursion depth might exceed the system's stack limit.
- **Integer Overflow:** Fibonacci numbers grow quickly, and large values of n will exceed the capacity of standard integer types.
- **Redundant Work:** The main issue is solving the same sub-problems repeatedly. This is why Dynamic Programming or Memoization is preferred for calculating Fibonacci numbers efficiently.`,
    complexity: { time: 'O(2ⁿ)', space: 'O(n)' },
    pseudocode: `procedure fibonacci(n)
    if n is 0
        return 0
    else if n is 1
        return 1
    else
        return fibonacci(n - 1) + fibonacci(n - 2)
    end if
end procedure`,
  },
  'tower-of-hanoi': {
    title: 'Tower of Hanoi',
    description: `The Tower of Hanoi is a classic mathematical puzzle that consists of three rods and a number of disks of different sizes, which can slide onto any rod. The puzzle starts with the disks in a neat stack in ascending order of size on one rod, the smallest at the top, making a conical shape.

The objective of the puzzle is to move the entire stack to another rod, obeying the following simple rules:
1. Only one disk can be moved at a time.
2. Each move consists of taking the upper disk from one of the stacks and placing it on top of another stack or on an empty rod.
3. No larger disk may be placed on top of a smaller disk.

### Step-by-Step Process (Recursive):
1. **Base Case:** If there's only one disk (n=1), move it directly from the source rod to the destination rod.
2. **Recursive Step:** For n > 1 disks:
   - Move n-1 disks from the source rod to the auxiliary rod using the destination rod as a temporary buffer.
   - Move the nth (largest) disk from the source rod to the destination rod.
   - Move the n-1 disks from the auxiliary rod to the destination rod using the source rod as a temporary buffer.

### Key Characteristics:
- **Recursive Nature:** The problem is perfectly suited for recursion, as moving n disks involves moving n-1 disks twice.
- **Exponential Complexity:** The number of moves required is 2ⁿ - 1.
- **Optimal Solution:** The recursive algorithm provides the minimum number of moves to solve the puzzle.

### Complexity Analysis:
- **Time Complexity:** O(2ⁿ) - Each call for n disks results in two recursive calls for n-1 disks, leading to an exponential number of moves.
- **Space Complexity:** O(n) - The depth of the recursion stack is 'n', representing the number of disks.

### Real-world Applications:
- **Computer Science Education:** A fundamental example for teaching recursion and exponential time complexity.
- **Algorithm Analysis:** Used to illustrate the difference between polynomial and exponential growth.
- **Psychological Research:** Used in cognitive psychology to study problem-solving skills and planning.
- **Data Backup Strategies:** The Tower of Hanoi rotation scheme is a common method for rotating backup media (like tapes) to balance data retention and media usage.

### Common Pitfalls:**
- **Exponential Growth:** The number of moves becomes unmanageable very quickly (e.g., for 64 disks, it would take billions of years to complete).
- **Stack Overflow:** For a large number of disks, the recursion depth might exceed the system's stack limit.
- **Incorrect Disk Placement:** Failing to follow the rule that a larger disk cannot be on top of a smaller one will lead to an invalid state.
- **Misunderstanding the Recursive Step:** Forgetting that the auxiliary and destination rods swap roles in the recursive calls is a common logic error.`,
    complexity: { time: 'O(2ⁿ)', space: 'O(n)' },
    pseudocode: `procedure hanoi(n, source, destination, auxiliary)
    if n is 1
        move disk from source to destination
        return
    end if
    
    hanoi(n - 1, source, auxiliary, destination)
    move disk from source to destination
    hanoi(n - 1, auxiliary, destination, source)
end procedure`,
  },
};
