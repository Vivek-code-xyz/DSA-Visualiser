import { Step, GraphData } from '../../types';

export const bfs = (data: GraphData, startNode: string): Step[] => {
  const steps: Step[] = [];
  const visited = new Set<string>();
  const queue: string[] = [startNode];
  visited.add(startNode);

  const adj: Record<string, string[]> = {};
  data.edges.forEach(edge => {
    if (!adj[edge.source]) adj[edge.source] = [];
    if (!adj[edge.target]) adj[edge.target] = [];
    adj[edge.source].push(edge.target);
    adj[edge.target].push(edge.source);
  });

  while (queue.length > 0) {
    const node = queue.shift()!;
    steps.push({ type: 'visit', node });

    const neighbors = adj[node] || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        steps.push({ type: 'edge', edge: [node, neighbor] });
        queue.push(neighbor);
      }
    }
  }
  return steps;
};

export const dfs = (data: GraphData, startNode: string): Step[] => {
  const steps: Step[] = [];
  const visited = new Set<string>();

  const adj: Record<string, string[]> = {};
  data.edges.forEach(edge => {
    if (!adj[edge.source]) adj[edge.source] = [];
    if (!adj[edge.target]) adj[edge.target] = [];
    adj[edge.source].push(edge.target);
    adj[edge.target].push(edge.source);
  });

  const traverse = (node: string) => {
    visited.add(node);
    steps.push({ type: 'visit', node });

    const neighbors = adj[node] || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        steps.push({ type: 'edge', edge: [node, neighbor] });
        traverse(neighbor);
      }
    }
  };

  traverse(startNode);
  return steps;
};

export const dijkstra = (data: GraphData, startNode: string): Step[] => {
  const steps: Step[] = [];
  const distances: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const nodes = data.nodes.map(n => n.id);
  
  nodes.forEach(node => {
    distances[node] = Infinity;
    prev[node] = null;
  });
  distances[startNode] = 0;

  const unvisited = new Set(nodes);
  const adj: Record<string, { node: string; weight: number }[]> = {};
  data.edges.forEach(edge => {
    if (!adj[edge.source]) adj[edge.source] = [];
    if (!adj[edge.target]) adj[edge.target] = [];
    // Mock weight as distance between nodes
    const sNode = data.nodes.find(n => n.id === edge.source)!;
    const tNode = data.nodes.find(n => n.id === edge.target)!;
    const weight = Math.sqrt(Math.pow(sNode.x - tNode.x, 2) + Math.pow(sNode.y - tNode.y, 2));
    
    adj[edge.source].push({ node: edge.target, weight });
    adj[edge.target].push({ node: edge.source, weight });
  });

  while (unvisited.size > 0) {
    let closestNode: string | null = null;
    unvisited.forEach(node => {
      if (closestNode === null || distances[node] < distances[closestNode]) {
        closestNode = node;
      }
    });

    if (closestNode === null || distances[closestNode] === Infinity) break;

    unvisited.delete(closestNode);
    steps.push({ type: 'visit', node: closestNode });

    const neighbors = adj[closestNode] || [];
    for (const neighbor of neighbors) {
      if (unvisited.has(neighbor.node)) {
        const alt = distances[closestNode] + neighbor.weight;
        steps.push({ type: 'edge', edge: [closestNode, neighbor.node] });
        if (alt < distances[neighbor.node]) {
          distances[neighbor.node] = alt;
          prev[neighbor.node] = closestNode;
          steps.push({ type: 'highlight', edge: [closestNode, neighbor.node] });
        }
      }
    }
  }
  return steps;
};

export const prims = (data: GraphData): Step[] => {
  const steps: Step[] = [];
  if (data.nodes.length === 0) return steps;

  const visited = new Set<string>();
  const startNode = data.nodes[0].id;
  visited.add(startNode);
  steps.push({ type: 'visit', node: startNode });

  const adj: Record<string, { node: string; weight: number }[]> = {};
  data.edges.forEach(edge => {
    if (!adj[edge.source]) adj[edge.source] = [];
    if (!adj[edge.target]) adj[edge.target] = [];
    const sNode = data.nodes.find(n => n.id === edge.source)!;
    const tNode = data.nodes.find(n => n.id === edge.target)!;
    const weight = Math.sqrt(Math.pow(sNode.x - tNode.x, 2) + Math.pow(sNode.y - tNode.y, 2));
    adj[edge.source].push({ node: edge.target, weight });
    adj[edge.target].push({ node: edge.source, weight });
  });

  while (visited.size < data.nodes.length) {
    let minWeight = Infinity;
    let nextEdge: [string, string] | null = null;

    visited.forEach(node => {
      const neighbors = adj[node] || [];
      neighbors.forEach(neighbor => {
        if (!visited.has(neighbor.node) && neighbor.weight < minWeight) {
          minWeight = neighbor.weight;
          nextEdge = [node, neighbor.node];
        }
      });
    });

    if (!nextEdge) break;

    visited.add(nextEdge[1]);
    steps.push({ type: 'edge', edge: nextEdge });
    steps.push({ type: 'visit', node: nextEdge[1] });
    steps.push({ type: 'highlight', edge: nextEdge });
  }
  return steps;
};

export const kruskals = (data: GraphData): Step[] => {
  const steps: Step[] = [];
  const edges = data.edges.map(edge => {
    const sNode = data.nodes.find(n => n.id === edge.source)!;
    const tNode = data.nodes.find(n => n.id === edge.target)!;
    const weight = Math.sqrt(Math.pow(sNode.x - tNode.x, 2) + Math.pow(sNode.y - tNode.y, 2));
    return { ...edge, weight };
  }).sort((a, b) => a.weight - b.weight);

  const parent: Record<string, string> = {};
  data.nodes.forEach(node => parent[node.id] = node.id);

  const find = (i: string): string => {
    if (parent[i] === i) return i;
    return find(parent[i]);
  };

  const union = (i: string, j: string) => {
    const rootI = find(i);
    const rootJ = find(j);
    parent[rootI] = rootJ;
  };

  edges.forEach(edge => {
    steps.push({ type: 'edge', edge: [edge.source, edge.target] });
    const rootSource = find(edge.source);
    const rootTarget = find(edge.target);

    if (rootSource !== rootTarget) {
      union(edge.source, edge.target);
      steps.push({ type: 'highlight', edge: [edge.source, edge.target] });
    }
  });

  return steps;
};
