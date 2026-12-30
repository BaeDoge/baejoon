'use client';

import { useEffect, useMemo, useState } from 'react';
import styles from './AlgorithmVisualizer.module.css';

const DEFAULT_VALUES = '38, 15, 42, 8, 27, 34, 19';
const DEFAULT_SEARCH_VALUES = '4, 9, 13, 17, 21, 26, 31, 36, 42, 47, 53, 60';
const GRAPH_NODES = [
  { id: 'A', x: 48, y: 92 }, { id: 'B', x: 165, y: 35 },
  { id: 'C', x: 165, y: 150 }, { id: 'D', x: 300, y: 35 },
  { id: 'E', x: 300, y: 150 }, { id: 'F', x: 425, y: 92 },
];
const WEIGHTED_EDGES = [
  { from: 'A', to: 'B', weight: 4 }, { from: 'A', to: 'C', weight: 2 },
  { from: 'C', to: 'B', weight: 1 }, { from: 'B', to: 'D', weight: 5 },
  { from: 'C', to: 'D', weight: 8 }, { from: 'C', to: 'E', weight: 10 },
  { from: 'D', to: 'E', weight: 2 }, { from: 'D', to: 'F', weight: 6 },
  { from: 'E', to: 'F', weight: 3 },
];
const BELLMAN_NODES = GRAPH_NODES.slice(0, 5);
const BELLMAN_EDGES = [
  { from: 'A', to: 'B', weight: 6 }, { from: 'A', to: 'C', weight: 7 },
  { from: 'B', to: 'C', weight: 8 }, { from: 'B', to: 'D', weight: 5 },
  { from: 'B', to: 'E', weight: -4 }, { from: 'C', to: 'D', weight: -3 },
  { from: 'C', to: 'E', weight: 9 }, { from: 'D', to: 'B', weight: -2 },
  { from: 'E', to: 'D', weight: 7 },
];
const FLOYD_NODES = GRAPH_NODES.slice(0, 4);
const FLOYD_EDGES = [
  { from: 'A', to: 'B', weight: 3 }, { from: 'A', to: 'D', weight: 7 },
  { from: 'B', to: 'A', weight: 8 }, { from: 'B', to: 'C', weight: 2 },
  { from: 'C', to: 'A', weight: 5 }, { from: 'C', to: 'D', weight: 1 },
  { from: 'D', to: 'A', weight: 2 },
];
const TOPO_EDGES = [
  { from: 'A', to: 'C' }, { from: 'A', to: 'D' }, { from: 'B', to: 'D' },
  { from: 'B', to: 'E' }, { from: 'C', to: 'F' }, { from: 'D', to: 'F' },
  { from: 'E', to: 'F' },
];

const COPY = {
  ko: {
    eyebrow: 'INTERACTIVE ALGORITHM PLAYGROUND',
    title: '알고리즘을 애니메이션으로\\n이해하기.',
    intro: '실행 과정을 한 단계씩 따라가고, 직접 재생하거나 속도를 조절해 보세요.',
    modes: [{ id: 'sort', label: '정렬' }, { id: 'search', label: '탐색' }, { id: 'graph', label: '그래프 알고리즘' }],
    algorithm: '알고리즘 선택', values: '입력 데이터', valuesHint: '쉼표로 구분한 정수 2~12개',
    target: '찾을 값', play: '재생', pause: '일시정지', previous: '이전 단계', next: '다음 단계', reset: '처음부터', speed: '재생 속도',
    time: '시간 복잡도', space: '공간 복잡도', principle: '동작 원리', step: '단계', of: '/',
    compare: '비교', swap: '교환', visit: '방문', relax: '거리 갱신', select: '선택', reject: '제외',
    sorted: '정렬 완료', current: '현재 처리', frontier: '대기 중', visited: '방문 순서',
    queue: '큐', stack: '스택', distances: '현재 최단 거리', selectedEdges: '선택한 간선',
    matrix: '거리 행렬', via: '경유 정점', ready: '진입 차수 0', order: '위상 정렬 순서',
    initial: '첫 단계부터 시작합니다.', complete: '알고리즘 실행이 완료되었습니다.',
    invalid: '정수를 2개 이상 12개 이하로 입력해 주세요.',
    countingRangeError: '계수 정렬은 최댓값과 최솟값의 차이가 1,000 이하인 데이터에서 실행해 주세요.',
    done: '완료',
    notSorted: '이진 탐색을 사용하려면 입력 배열을 오름차순으로 정렬해 주세요.',
    noPath: '도달할 수 없는 정점은 ∞로 표시됩니다.',
    startNode: '시작 정점 A를 기준으로 실행합니다.',
    graphNote: '예제 그래프를 사용합니다. 각 정점과 간선의 상태가 단계별로 바뀝니다.',
    algorithms: {
      bubble: '버블 정렬', selection: '선택 정렬', insertion: '삽입 정렬', quick: '퀵 정렬',
      merge: '병합 정렬', heap: '힙 정렬', shell: '셸 정렬', counting: '계수 정렬',
      linear: '선형 탐색', binary: '이진 탐색',
      bfs: '너비 우선 탐색 (BFS)', dfs: '깊이 우선 탐색 (DFS)',
      dijkstra: '다익스트라', bellman: '벨만–포드', floyd: '플로이드–워셜',
      prim: '프림', kruskal: '크루스칼', topo: '위상 정렬',
    },
    descriptions: {
      bubble: '이웃한 두 원소를 비교하고 순서가 반대라면 교환합니다. 큰 값이 한 번의 순회마다 오른쪽으로 이동합니다.',
      selection: '정렬되지 않은 구간에서 최솟값을 찾아 맨 앞 원소와 교환합니다.',
      insertion: '앞쪽의 정렬된 구간에서 알맞은 위치를 찾아 현재 원소를 삽입합니다.',
      quick: '피벗을 기준으로 작은 값과 큰 값을 분리한 뒤, 두 구간에 같은 과정을 재귀적으로 적용합니다.',
      merge: '배열을 작은 구간으로 나눈 후 정렬된 두 구간을 비교하며 하나로 합칩니다.',
      heap: '최대 힙을 구성하고 루트의 최댓값을 배열 끝으로 옮기는 과정을 반복합니다.',
      shell: '일정한 간격(gap)을 둔 원소끼리 먼저 정렬하고 간격을 줄여 최종 정렬합니다.',
      counting: '값의 출현 횟수를 세고 누적 위치를 계산해 정렬된 배열을 구성합니다.',
      linear: '배열의 첫 원소부터 차례로 목표 값과 비교합니다.',
      binary: '정렬된 배열의 가운데 값을 확인하고, 비교 결과에 따라 탐색 범위를 절반으로 줄입니다.',
      bfs: '큐를 사용해 시작 정점과 가까운 정점부터 방문합니다.',
      dfs: '스택을 사용해 한 경로를 가능한 깊게 탐색한 뒤 되돌아옵니다.',
      dijkstra: '가장 가까운 미방문 정점을 확정하고 인접 정점의 거리를 완화합니다. 음수 가중치가 없는 그래프에 사용합니다.',
      bellman: '모든 간선을 반복해서 완화합니다. 음수 가중치가 있어도 사용할 수 있고 음수 사이클을 감지할 수 있습니다.',
      floyd: '모든 정점 쌍에 대해 다른 정점을 경유했을 때 더 짧아지는지 확인합니다.',
      prim: '현재 신장 트리와 연결된 간선 중 가장 가벼운 간선을 선택해 정점을 하나씩 추가합니다.',
      kruskal: '간선을 가중치 순으로 살펴보며 사이클을 만들지 않는 간선만 선택합니다.',
      topo: '진입 차수가 0인 정점을 큐에서 꺼내 결과에 추가하고, 연결된 간선의 진입 차수를 줄입니다.',
    },
    status: { pivot: '피벗', merge: '병합', build: '힙 구성', gap: '간격', pass: '순회', found: '찾음', notFound: '찾지 못함', negative: '음수 사이클 확인' },
  },
  en: {
    eyebrow: 'INTERACTIVE ALGORITHM PLAYGROUND',
    title: 'Understand algorithms\\nthrough animation.',
    intro: 'Follow each operation step by step, play the trace, and adjust its speed.',
    modes: [{ id: 'sort', label: 'Sorting' }, { id: 'search', label: 'Searching' }, { id: 'graph', label: 'Graph algorithms' }],
    algorithm: 'Choose an algorithm', values: 'Input values', valuesHint: 'Enter 2–12 integers separated by commas',
    target: 'Target value', play: 'Play', pause: 'Pause', previous: 'Previous step', next: 'Next step', reset: 'Restart', speed: 'Playback speed',
    time: 'Time complexity', space: 'Space complexity', principle: 'How it works', step: 'Step', of: '/',
    compare: 'Compare', swap: 'Swap', visit: 'Visit', relax: 'Relax', select: 'Select', reject: 'Skip',
    sorted: 'Sorted', current: 'Current', frontier: 'Frontier', visited: 'Visit order',
    queue: 'Queue', stack: 'Stack', distances: 'Current shortest distances', selectedEdges: 'Selected edges',
    matrix: 'Distance matrix', via: 'Via vertex', ready: 'Zero in-degree', order: 'Topological order',
    initial: 'Ready to begin.', complete: 'The algorithm has finished.', invalid: 'Enter 2–12 integers.',
    countingRangeError: 'For counting sort, keep the difference between the maximum and minimum values at 1,000 or less.',
    done: 'Done',
    notSorted: 'Sort the input in ascending order before using binary search.',
    noPath: 'Unreachable vertices are shown as ∞.', startNode: 'Execution starts at vertex A.',
    graphNote: 'A sample graph is used. Vertex and edge states change at each step.',
    algorithms: {
      bubble: 'Bubble sort', selection: 'Selection sort', insertion: 'Insertion sort', quick: 'Quick sort',
      merge: 'Merge sort', heap: 'Heap sort', shell: 'Shell sort', counting: 'Counting sort',
      linear: 'Linear search', binary: 'Binary search',
      bfs: 'Breadth-first search (BFS)', dfs: 'Depth-first search (DFS)',
      dijkstra: 'Dijkstra', bellman: 'Bellman–Ford', floyd: 'Floyd–Warshall',
      prim: 'Prim', kruskal: 'Kruskal', topo: 'Topological sort',
    },
    descriptions: {
      bubble: 'Compare adjacent elements and swap them when they are out of order. Large values move to the right after each pass.',
      selection: 'Find the minimum in the unsorted portion and swap it into the first unsorted position.',
      insertion: 'Find the right position in the sorted prefix and insert the current value.',
      quick: 'Partition values around a pivot, then recursively sort the two resulting ranges.',
      merge: 'Split the array into smaller ranges, then merge sorted ranges by comparing their first values.',
      heap: 'Build a max heap and repeatedly move its maximum root to the end of the array.',
      shell: 'Sort elements separated by a gap, then reduce the gap until the array is fully sorted.',
      counting: 'Count occurrences, calculate cumulative positions, and construct the sorted output.',
      linear: 'Compare the target with each element, starting from the beginning.',
      binary: 'Inspect the middle value of a sorted array and halve the search range after each comparison.',
      bfs: 'Use a queue to visit vertices in increasing distance from the start.',
      dfs: 'Use a stack to follow one path as deeply as possible before backtracking.',
      dijkstra: 'Finalize the nearest unvisited vertex and relax its adjacent edges. It requires non-negative edge weights.',
      bellman: 'Relax every edge repeatedly. It supports negative weights and can detect negative cycles.',
      floyd: 'Check whether routing a pair of vertices through another vertex produces a shorter path.',
      prim: 'Grow a spanning tree by repeatedly choosing the lightest edge crossing its boundary.',
      kruskal: 'Process edges by weight and keep only those that do not create a cycle.',
      topo: 'Remove zero-in-degree vertices one by one and update the in-degrees of their neighbors.',
    },
    status: { pivot: 'Pivot', merge: 'Merge', build: 'Heap', gap: 'Gap', pass: 'Pass', found: 'Found', notFound: 'Not found', negative: 'Negative cycle check' },
  },
};

const COMPLEXITY = {
  bubble: ['O(n²)', 'O(1)'], selection: ['O(n²)', 'O(1)'], insertion: ['O(n²)', 'O(1)'],
  quick: ['O(n log n) avg.', 'O(log n)'], merge: ['O(n log n)', 'O(n)'],
  heap: ['O(n log n)', 'O(1)'], shell: ['O(n²) worst', 'O(1)'], counting: ['O(n + k)', 'O(n + k)'],
  linear: ['O(n)', 'O(1)'], binary: ['O(log n)', 'O(1)'],
  bfs: ['O(V + E)', 'O(V)'], dfs: ['O(V + E)', 'O(V)'],
  dijkstra: ['O(V² + E)', 'O(V)'], bellman: ['O(VE)', 'O(V)'],
  floyd: ['O(V³)', 'O(V²)'], prim: ['O(VE)', 'O(V)'],
  kruskal: ['O(E log E)', 'O(V)'], topo: ['O(V + E)', 'O(V + E)'],
};

function parseValues(input) {
  const values = input.split(/[,\s]+/).filter(Boolean).map(Number);
  if (values.length < 2 || values.length > 12 || values.some((value) => !Number.isSafeInteger(value))) return null;
  return values;
}

function makeArrayTrace(values, algorithm, t) {
  const array = [...values];
  const steps = [];
  const sorted = new Set();
  const add = (type, message, active = [], extra = {}) => steps.push({
    kind: 'array', type, array: [...array], active: [...active], sorted: [...sorted], message, ...extra,
  });
  add('start', t.initial);

  if (algorithm === 'bubble') {
    for (let end = array.length - 1; end > 0; end -= 1) {
      for (let i = 0; i < end; i += 1) {
        add('compare', t.compare + ': ' + array[i] + ' ↔ ' + array[i + 1], [i, i + 1]);
        if (array[i] > array[i + 1]) {
          [array[i], array[i + 1]] = [array[i + 1], array[i]];
          add('swap', t.swap + ': ' + array[i] + ' ↔ ' + array[i + 1], [i, i + 1]);
        }
      }
      sorted.add(end);
      add('pass', t.status.pass + ': ' + array[end], [], { sorted: [...sorted] });
    }
    sorted.add(0);
  } else if (algorithm === 'selection') {
    for (let start = 0; start < array.length - 1; start += 1) {
      let min = start;
      for (let j = start + 1; j < array.length; j += 1) {
        add('compare', t.compare + ': ' + array[min] + ' ↔ ' + array[j], [min, j]);
        if (array[j] < array[min]) min = j;
      }
      if (min !== start) {
        [array[start], array[min]] = [array[min], array[start]];
        add('swap', t.swap + ': ' + array[start] + ' ↔ ' + array[min], [start, min]);
      }
      sorted.add(start);
      add('pass', t.sorted + ': ' + array[start]);
    }
    sorted.add(array.length - 1);
  } else if (algorithm === 'insertion') {
    for (let i = 1; i < array.length; i += 1) {
      const key = array[i];
      let j = i - 1;
      while (j >= 0) {
        add('compare', t.compare + ': ' + array[j] + ' ↔ ' + key, [j, j + 1]);
        if (array[j] <= key) break;
        array[j + 1] = array[j];
        add('move', t.swap + ': ' + array[j] + ' → ' + (j + 1), [j, j + 1]);
        j -= 1;
      }
      array[j + 1] = key;
      add('insert', t.sorted + ': ' + key, [j + 1]);
    }
  } else if (algorithm === 'quick') {
    const partition = (low, high) => {
      const pivot = array[high];
      add('pivot', t.status.pivot + ': ' + pivot, [high]);
      let boundary = low;
      for (let j = low; j < high; j += 1) {
        add('compare', t.compare + ': ' + array[j] + ' ↔ ' + pivot, [j, high]);
        if (array[j] <= pivot) {
          if (boundary !== j) {
            [array[boundary], array[j]] = [array[j], array[boundary]];
            add('swap', t.swap + ': ' + array[boundary] + ' ↔ ' + array[j], [boundary, j]);
          }
          boundary += 1;
        }
      }
      [array[boundary], array[high]] = [array[high], array[boundary]];
      sorted.add(boundary);
      add('partition', t.status.pivot + ' ' + pivot + ' → ' + boundary, [boundary]);
      return boundary;
    };
    const quick = (low, high) => {
      if (low > high) return;
      if (low === high) { sorted.add(low); add('pass', t.sorted + ': ' + array[low], [low]); return; }
      const pivot = partition(low, high);
      quick(low, pivot - 1);
      quick(pivot + 1, high);
    };
    quick(0, array.length - 1);
  } else if (algorithm === 'merge') {
    const mergeSort = (left, right) => {
      if (right - left <= 1) return;
      const middle = Math.floor((left + right) / 2);
      mergeSort(left, middle);
      mergeSort(middle, right);
      const merged = [];
      let i = left; let j = middle;
      while (i < middle && j < right) {
        add('compare', t.compare + ': ' + array[i] + ' ↔ ' + array[j], [i, j]);
        if (array[i] <= array[j]) merged.push(array[i++]);
        else merged.push(array[j++]);
      }
      while (i < middle) merged.push(array[i++]);
      while (j < right) merged.push(array[j++]);
      merged.forEach((value, offset) => {
        array[left + offset] = value;
        add('merge', t.status.merge + ': ' + value, [left + offset]);
      });
    };
    mergeSort(0, array.length);
  } else if (algorithm === 'heap') {
    const heapify = (size, root) => {
      let largest = root;
      const left = 2 * root + 1; const right = left + 1;
      if (left < size) {
        add('compare', t.compare + ': ' + array[largest] + ' ↔ ' + array[left], [largest, left]);
        if (array[left] > array[largest]) largest = left;
      }
      if (right < size) {
        add('compare', t.compare + ': ' + array[largest] + ' ↔ ' + array[right], [largest, right]);
        if (array[right] > array[largest]) largest = right;
      }
      if (largest !== root) {
        [array[root], array[largest]] = [array[largest], array[root]];
        add('swap', t.swap + ': ' + array[root] + ' ↔ ' + array[largest], [root, largest]);
        heapify(size, largest);
      }
    };
    for (let i = Math.floor(array.length / 2) - 1; i >= 0; i -= 1) heapify(array.length, i);
    add('build', t.status.build);
    for (let end = array.length - 1; end > 0; end -= 1) {
      [array[0], array[end]] = [array[end], array[0]];
      sorted.add(end);
      add('swap', t.swap + ': ' + array[end] + ' → ' + end, [0, end]);
      heapify(end, 0);
    }
    sorted.add(0);
  } else if (algorithm === 'shell') {
    for (let gap = Math.floor(array.length / 2); gap > 0; gap = Math.floor(gap / 2)) {
      add('gap', t.status.gap + ': ' + gap);
      for (let i = gap; i < array.length; i += 1) {
        const value = array[i];
        let j = i;
        while (j >= gap) {
          add('compare', t.compare + ': ' + array[j - gap] + ' ↔ ' + value, [j - gap, j]);
          if (array[j - gap] <= value) break;
          array[j] = array[j - gap];
          add('move', t.swap + ': ' + array[j] + ' → ' + j, [j - gap, j]);
          j -= gap;
        }
        array[j] = value;
        add('insert', t.sorted + ': ' + value, [j]);
      }
    }
  } else if (algorithm === 'counting') {
    const min = Math.min(...array);
    const max = Math.max(...array);
    if (max - min > 1000) {
      add('invalid', t.countingRangeError);
      return steps;
    }
    const counts = Array(max - min + 1).fill(0);
    array.forEach((value, index) => {
      counts[value - min] += 1;
      add('count', value + ' ' + t.visit, [index], { counts: [...counts], countMin: min });
    });
    let cursor = 0;
    counts.forEach((count, offset) => {
      for (let n = 0; n < count; n += 1) {
        array[cursor] = min + offset;
        add('write', t.sorted + ': ' + array[cursor], [cursor], { counts: [...counts], countMin: min });
        cursor += 1;
      }
    });
  }

  for (let i = 0; i < array.length; i += 1) sorted.add(i);
  add('complete', t.complete, [], { sorted: [...sorted] });
  return steps;
}

function makeSearchTrace(values, algorithm, target, t) {
  const sorted = [...values].sort((a, b) => a - b);
  if (algorithm === 'binary' && values.some((value, index) => value !== sorted[index])) {
    return [{ kind: 'search', type: 'invalid', array: values, active: [], low: 0, high: values.length - 1, mid: null, message: t.notSorted }];
  }
  const steps = [];
  const add = (type, active, low, high, mid, message, found = -1) => steps.push({
    kind: 'search', type, array: [...values], active, low, high, mid, found, message,
  });
  add('start', [], 0, values.length - 1, null, t.initial);
  if (algorithm === 'linear') {
    for (let i = 0; i < values.length; i += 1) {
      add('compare', [i], 0, values.length - 1, i, t.compare + ': ' + values[i]);
      if (values[i] === target) {
        add('found', [i], i, i, i, t.status.found + ': ' + target, i);
        return steps;
      }
    }
  } else {
    let low = 0; let high = values.length - 1;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      add('compare', [mid], low, high, mid, t.compare + ': ' + values[mid]);
      if (values[mid] === target) {
        add('found', [mid], low, high, mid, t.status.found + ': ' + target, mid);
        return steps;
      }
      if (values[mid] < target) low = mid + 1;
      else high = mid - 1;
      add('range', [], low, high, mid, t.frontier + ': ' + (low <= high ? values[low] + ' … ' + values[high] : '—'));
    }
  }
  add('missing', [], 0, values.length - 1, null, t.status.notFound + ': ' + target);
  return steps;
}

function undirectedAdjacency(nodes, edges) {
  const adjacency = Object.fromEntries(nodes.map((node) => [node.id, []]));
  edges.forEach((edge) => {
    adjacency[edge.from]?.push(edge.to);
    adjacency[edge.to]?.push(edge.from);
  });
  return adjacency;
}

function graphSnapshot(type, message, nodes, edges, extra = {}) {
  return { kind: 'graph', type, message, nodes, edges, visited: [], frontier: [], distances: null, selectedEdges: [], activeEdge: null, ...extra };
}

function makeTraversalTrace(algorithm, t) {
  const nodes = GRAPH_NODES.slice(0, 6);
  const edges = WEIGHTED_EDGES.map((edge) => ({ ...edge }));
  const adjacency = undirectedAdjacency(nodes, edges);
  const queue = ['A']; const visited = []; const steps = [];
  const add = (type, message, current = null) => steps.push(graphSnapshot(type, message, nodes, edges, {
    current, visited: [...visited], frontier: [...queue], selectedEdges: [],
  }));
  add('start', t.startNode);
  while (queue.length) {
    const current = algorithm === 'bfs' ? queue.shift() : queue.pop();
    if (visited.includes(current)) continue;
    visited.push(current);
    add('visit', t.visit + ': ' + current, current);
    const neighbors = algorithm === 'bfs' ? adjacency[current] : [...adjacency[current]].reverse();
    neighbors.forEach((next) => {
      if (!visited.includes(next) && !queue.includes(next)) {
        queue.push(next);
        add('discover', t.frontier + ': ' + next, current);
      }
    });
  }
  add('complete', t.complete, null);
  return steps;
}

function makeDijkstraTrace(t) {
  const nodes = GRAPH_NODES.slice(0, 6);
  const edges = WEIGHTED_EDGES.map((edge) => ({ ...edge, directed: false }));
  const adjacency = undirectedAdjacency(nodes, edges);
  const distances = Object.fromEntries(nodes.map((node) => [node.id, Infinity]));
  const done = new Set(); const steps = [];
  distances.A = 0;
  const add = (type, message, current = null, activeEdge = null) => steps.push(graphSnapshot(type, message, nodes, edges, {
    current, visited: [...done], frontier: nodes.filter((node) => !done.has(node.id)).map((node) => node.id),
    distances: { ...distances }, activeEdge,
  }));
  add('start', t.startNode);
  while (done.size < nodes.length) {
    const current = nodes.map((node) => node.id).filter((id) => !done.has(id)).reduce((best, id) => best === null || distances[id] < distances[best] ? id : best, null);
    if (current === undefined || distances[current] === Infinity) break;
    done.add(current);
    add('visit', t.visit + ': ' + current, current);
    adjacency[current].forEach((next) => {
      if (done.has(next)) return;
      const edge = edges.find((item) => (item.from === current && item.to === next) || (item.from === next && item.to === current));
      add('compare', t.compare + ': ' + current + ' → ' + next + ' (' + edge.weight + ')', current, edge);
      const candidate = distances[current] + edge.weight;
      if (candidate < distances[next]) {
        distances[next] = candidate;
        add('relax', next + ': ' + candidate, current, edge);
      }
    });
  }
  add('complete', t.complete);
  return steps;
}

function makeBellmanTrace(t) {
  const nodes = BELLMAN_NODES;
  const edges = BELLMAN_EDGES.map((edge) => ({ ...edge, directed: true }));
  const distances = Object.fromEntries(nodes.map((node) => [node.id, Infinity]));
  const steps = [];
  distances.A = 0;
  const add = (type, message, activeEdge = null, pass = 0) => steps.push(graphSnapshot(type, message, nodes, edges, {
    distances: { ...distances }, activeEdge, pass,
  }));
  add('start', t.startNode);
  for (let pass = 1; pass < nodes.length; pass += 1) {
    let changed = false;
    for (const edge of edges) {
      add('compare', t.compare + ': ' + edge.from + ' → ' + edge.to + ' (' + edge.weight + ')', edge, pass);
      if (distances[edge.from] !== Infinity && distances[edge.from] + edge.weight < distances[edge.to]) {
        distances[edge.to] = distances[edge.from] + edge.weight;
        changed = true;
        add('relax', edge.to + ': ' + distances[edge.to], edge, pass);
      }
    }
    if (!changed) break;
  }
  const negativeCycle = edges.some((edge) => distances[edge.from] !== Infinity && distances[edge.from] + edge.weight < distances[edge.to]);
  add('complete', negativeCycle ? t.status.negative : t.complete);
  return steps;
}

function makeFloydTrace(t) {
  const nodes = FLOYD_NODES.map((node) => node.id);
  const matrix = nodes.map((from) => nodes.map((to) => from === to ? 0 : Infinity));
  FLOYD_EDGES.forEach((edge) => { matrix[nodes.indexOf(edge.from)][nodes.indexOf(edge.to)] = edge.weight; });
  const steps = [];
  const add = (type, message, via = null, row = null, column = null) => steps.push({
    kind: 'matrix', type, message, matrix: matrix.map((line) => [...line]), via, row, column, nodes,
  });
  add('start', t.initial);
  for (let k = 0; k < nodes.length; k += 1) {
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = 0; j < nodes.length; j += 1) {
        const candidate = matrix[i][k] + matrix[k][j];
        if (candidate < matrix[i][j]) {
          matrix[i][j] = candidate;
          add('relax', nodes[i] + ' → ' + nodes[j] + ' via ' + nodes[k] + ': ' + candidate, k, i, j);
        } else {
          add('compare', nodes[i] + ' → ' + nodes[j] + ' via ' + nodes[k], k, i, j);
        }
      }
    }
  }
  add('complete', t.complete);
  return steps;
}

function makeMstTrace(algorithm, t) {
  const nodes = GRAPH_NODES.slice(0, 6);
  const edges = WEIGHTED_EDGES.map((edge) => ({ ...edge, directed: false }));
  const chosen = []; const visited = []; const steps = [];
  const add = (type, message, activeEdge = null) => steps.push(graphSnapshot(type, message, nodes, edges, {
    visited: [...visited], selectedEdges: [...chosen], activeEdge,
  }));
  add('start', t.startNode);
  if (algorithm === 'kruskal') {
    const parent = Object.fromEntries(nodes.map((node) => [node.id, node.id]));
    const find = (x) => parent[x] === x ? x : (parent[x] = find(parent[x]));
    const ordered = [...edges].sort((a, b) => a.weight - b.weight);
    for (const edge of ordered) {
      add('compare', t.compare + ': ' + edge.from + ' — ' + edge.to + ' (' + edge.weight + ')', edge);
      const a = find(edge.from); const b = find(edge.to);
      if (a !== b) {
        parent[a] = b; chosen.push(edge);
        add('select', t.select + ': ' + edge.from + ' — ' + edge.to, edge);
      } else add('reject', t.reject + ': ' + edge.from + ' — ' + edge.to, edge);
      if (chosen.length === nodes.length - 1) break;
    }
  } else {
    visited.push('A');
    while (visited.length < nodes.length) {
      const candidates = edges.filter((edge) => visited.includes(edge.from) !== visited.includes(edge.to));
      const edge = candidates.reduce((best, candidate) => !best || candidate.weight < best.weight ? candidate : best, null);
      if (!edge) break;
      const next = visited.includes(edge.from) ? edge.to : edge.from;
      chosen.push(edge); visited.push(next);
      add('select', t.select + ': ' + edge.from + ' — ' + edge.to + ' (' + edge.weight + ')', edge);
    }
  }
  add('complete', t.complete);
  return steps;
}

function makeTopoTrace(t) {
  const nodes = GRAPH_NODES.slice(0, 6);
  const edges = TOPO_EDGES.map((edge) => ({ ...edge, weight: null, directed: true }));
  const indegree = Object.fromEntries(nodes.map((node) => [node.id, 0]));
  const adjacency = Object.fromEntries(nodes.map((node) => [node.id, []]));
  edges.forEach((edge) => { adjacency[edge.from].push(edge.to); indegree[edge.to] += 1; });
  const queue = nodes.map((node) => node.id).filter((id) => indegree[id] === 0);
  const order = []; const steps = [];
  const add = (type, message, current = null, activeEdge = null) => steps.push(graphSnapshot(type, message, nodes, edges, {
    current, activeEdge, visited: [...order], frontier: [...queue], order: [...order], indegree: { ...indegree },
  }));
  add('start', t.startNode);
  while (queue.length) {
    const current = queue.shift(); order.push(current);
    add('visit', t.visit + ': ' + current, current);
    adjacency[current].forEach((next) => {
      indegree[next] -= 1;
      add('relax', next + ' in-degree: ' + indegree[next], current, edges.find((edge) => edge.from === current && edge.to === next));
      if (indegree[next] === 0) queue.push(next);
    });
  }
  add('complete', order.length === nodes.length ? t.complete : 'Cycle detected', null);
  return steps;
}

function makeTrace(mode, algorithm, values, target, t) {
  if (mode === 'sort') return makeArrayTrace(values || [38, 15, 42, 8, 27, 34, 19], algorithm, t);
  if (mode === 'search') return makeSearchTrace(values || [4, 9, 13, 17, 21, 26, 31, 36, 42, 47, 53, 60], algorithm, target, t);
  if (algorithm === 'bfs' || algorithm === 'dfs') return makeTraversalTrace(algorithm, t);
  if (algorithm === 'dijkstra') return makeDijkstraTrace(t);
  if (algorithm === 'bellman') return makeBellmanTrace(t);
  if (algorithm === 'floyd') return makeFloydTrace(t);
  if (algorithm === 'prim' || algorithm === 'kruskal') return makeMstTrace(algorithm, t);
  return makeTopoTrace(t);
}

function getEdgeKey(edge) {
  return edge.from + '-' + edge.to;
}

function Complexity({ label, value }) {
  return <div className={styles.complexityItem}><span>{label}</span><strong>{value}</strong></div>;
}

function GraphView({ step, t, algorithm }) {
  const nodes = step.nodes || GRAPH_NODES;
  const edges = step.edges || [];
  const selected = new Set((step.selectedEdges || []).map(getEdgeKey));
  const active = step.activeEdge ? getEdgeKey(step.activeEdge) : null;
  const nodeMap = Object.fromEntries(nodes.map((node) => [node.id, node]));
  return (
    <>
      <div className={styles.graphCanvas + ' ' + styles.expandedGraph}>
        <svg viewBox="0 0 470 190" role="img" aria-label={t.graphNote}>
          <defs><marker id="algorithm-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#8aa58a" /></marker></defs>
          {edges.map((edge) => {
            const a = nodeMap[edge.from]; const b = nodeMap[edge.to];
            if (!a || !b) return null;
            const key = getEdgeKey(edge);
            const picked = selected.has(key) || selected.has(edge.to + '-' + edge.from);
            const highlighted = active === key || active === edge.to + '-' + edge.from;
            const dx = b.x - a.x; const dy = b.y - a.y; const length = Math.sqrt(dx * dx + dy * dy) || 1;
            const x1 = a.x + (dx / length) * 22; const y1 = a.y + (dy / length) * 22;
            const x2 = b.x - (dx / length) * 24; const y2 = b.y - (dy / length) * 24;
            return <g key={key}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} className={[styles.graphEdge, picked ? styles.edgeSelected : '', highlighted ? styles.edgeActive : ''].join(' ')} markerEnd={edge.directed ? 'url(#algorithm-arrow)' : undefined} />
              {edge.weight !== null && edge.weight !== undefined && <text x={(a.x + b.x) / 2} y={(a.y + b.y) / 2 - 7} className={styles.edgeWeight}>{edge.weight}</text>}
            </g>;
          })}
          {nodes.map((node) => {
            const isVisited = (step.visited || []).includes(node.id);
            const isQueued = (step.frontier || []).includes(node.id);
            const isCurrent = step.current === node.id;
            const className = isCurrent ? styles.graphCurrent : isVisited ? styles.graphVisited : isQueued ? styles.graphQueued : styles.graphNode;
            return <g key={node.id}>
              <circle cx={node.x} cy={node.y} r="21" className={className} />
              <text x={node.x} y={node.y + 5} className={styles.graphNodeLabel}>{node.id}</text>
              {step.distances && <text x={node.x} y={node.y + 36} className={styles.nodeDistance}>{step.distances[node.id] === Infinity ? '∞' : step.distances[node.id]}</text>}
            </g>;
          })}
        </svg>
      </div>
      <div className={styles.graphStatus}>
        <div><span>{step.distances ? t.distances : step.order ? t.order : t.visited}</span><strong>{step.distances ? nodes.map((node) => node.id + ':' + (step.distances[node.id] === Infinity ? '∞' : step.distances[node.id])).join('  ·  ') : (step.order || step.visited || []).join(' → ') || '—'}</strong></div>
        <div><span>{algorithm === 'prim' || algorithm === 'kruskal' ? t.selectedEdges : algorithm === 'bellman' ? t.status.pass : step.order ? t.ready : t.frontier}</span><strong>{algorithm === 'prim' || algorithm === 'kruskal' ? (step.selectedEdges || []).map((edge) => edge.from + edge.to).join(' · ') || '—' : algorithm === 'bellman' ? step.pass ?? '—' : step.frontier?.join(' · ') || '—'}</strong></div>
      </div>
      <div className={styles.legend}>
        <span><i className={styles.legendCompare} />{t.current}</span>
        <span><i className={styles.legendSorted} />{t.visit}</span>
        <span><i className={styles.legendFrontier} />{t.frontier}</span>
        {step.selectedEdges?.length > 0 && <span><i className={styles.legendSelected} />{t.selectedEdges}</span>}
      </div>
    </>
  );
}

export default function AlgorithmVisualizer({ locale = 'ko' }) {
  const t = COPY[locale] || COPY.ko;
  const [mode, setMode] = useState('sort');
  const [algorithm, setAlgorithm] = useState('bubble');
  const [arrayInput, setArrayInput] = useState(DEFAULT_VALUES);
  const [targetInput, setTargetInput] = useState('36');
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const values = parseValues(arrayInput);
  const target = Number.parseInt(targetInput, 10);
  const safeTarget = Number.isFinite(target) ? target : 36;
  const steps = useMemo(
    () => makeTrace(mode, algorithm, values, safeTarget, t),
    [mode, algorithm, arrayInput, safeTarget, t],
  );
  const step = steps[Math.min(stepIndex, steps.length - 1)] || steps[0];
  const isLastStep = stepIndex >= steps.length - 1;
  const complexity = COMPLEXITY[algorithm] || ['—', '—'];

  useEffect(() => {
    if (!isPlaying || isLastStep) return undefined;
    const timer = window.setTimeout(() => {
      const next = Math.min(stepIndex + 1, steps.length - 1);
      setStepIndex(next);
      if (next >= steps.length - 1) setIsPlaying(false);
    }, 950 / speed);
    return () => window.clearTimeout(timer);
  }, [isPlaying, isLastStep, stepIndex, steps.length, speed]);

  function updateSetting(update) {
    setIsPlaying(false);
    setStepIndex(0);
    update();
  }

  function changeMode(nextMode) {
    updateSetting(() => {
      if (nextMode === 'search' && arrayInput === DEFAULT_VALUES) setArrayInput(DEFAULT_SEARCH_VALUES);
      if (nextMode === 'sort' && arrayInput === DEFAULT_SEARCH_VALUES) setArrayInput(DEFAULT_VALUES);
      setMode(nextMode);
      setAlgorithm(nextMode === 'sort' ? 'bubble' : nextMode === 'search' ? 'linear' : 'bfs');
    });
  }

  function reset() { setIsPlaying(false); setStepIndex(0); }
  function previous() { setIsPlaying(false); setStepIndex((value) => Math.max(0, value - 1)); }
  function next() { setIsPlaying(false); setStepIndex((value) => Math.min(value + 1, steps.length - 1)); }
  function togglePlayback() {
    if (isPlaying) { setIsPlaying(false); return; }
    if (isLastStep) setStepIndex(0);
    setIsPlaying(true);
  }

  const algorithmOptions = mode === 'sort'
    ? ['bubble', 'selection', 'insertion', 'quick', 'merge', 'heap', 'shell', 'counting']
    : mode === 'search' ? ['linear', 'binary']
      : ['bfs', 'dfs', 'dijkstra', 'bellman', 'floyd', 'prim', 'kruskal', 'topo'];
  const hasArrayInput = mode !== 'graph';
  const description = t.descriptions[algorithm];

  return (
    <section className={styles.page}>
      <header className={styles.hero}>
        <span className={styles.eyebrow}>{t.eyebrow}</span>
        <h1>{locale === 'en' ? <>Algorithms through<br /><span>animation.</span></> : <>애니메이션으로 보는<br /><span>알고리즘</span></>}</h1>
        <p>{t.intro}</p>
      </header>

      <div className={styles.workspace}>
        <div className={styles.modeTabs} role="tablist" aria-label={locale === 'en' ? 'Algorithm categories' : '알고리즘 분류'}>
          {t.modes.map((item) => <button key={item.id} type="button" role="tab" aria-selected={mode === item.id} className={mode === item.id ? styles.activeTab : ''} onClick={() => changeMode(item.id)}>{item.label}</button>)}
        </div>

        <div className={styles.toolbar}>
          <label className={styles.field}>
            <span>{t.algorithm}</span>
            <select value={algorithm} onChange={(event) => updateSetting(() => setAlgorithm(event.target.value))}>
              {algorithmOptions.map((id) => <option key={id} value={id}>{t.algorithms[id]}</option>)}
            </select>
          </label>
          {hasArrayInput && <>
            <label className={styles.field + ' ' + styles.arrayField}>
              <span>{mode === 'search' ? t.values : t.values}</span>
              <input value={arrayInput} onChange={(event) => updateSetting(() => setArrayInput(event.target.value))} aria-label={t.values} aria-invalid={!values} placeholder={t.valuesHint} />
            </label>
            {mode === 'search' && <label className={styles.field}>
              <span>{t.target}</span>
              <input type="number" value={targetInput} onChange={(event) => updateSetting(() => setTargetInput(event.target.value))} />
            </label>}
          </>}
          <div className={styles.complexity}>
            <Complexity label={t.time} value={complexity[0]} />
            <Complexity label={t.space} value={complexity[1]} />
          </div>
        </div>

        {(step.kind === 'array' || step.kind === 'search') && (
          <div className={styles.visualPanel} key={algorithm}>
            <div className={styles.visualHeading}><strong>{t.values}</strong><span>{t.step} {stepIndex + 1} {t.of} {steps.length}</span></div>
            {values && step.type !== 'invalid' ? (
              <div className={styles.bars} role="img" aria-label={t.values}>
                {step.array.map((value, index) => {
                  const max = Math.max(...step.array.map((item) => Math.abs(item)), 1);
                  const height = Math.max(12, Math.round(Math.abs(value) / max * 100));
                  const active = (step.active || []).includes(index);
                  const sorted = (step.sorted || []).includes(index) || step.type === 'complete';
                  const discarded = step.kind === 'search' && step.type === 'range' && (index < step.low || index > step.high);
                  const found = step.kind === 'search' && step.found === index;
                  return <div className={styles.barColumn} key={index}>
                    <div className={[styles.bar, active ? styles.barActive : '', sorted ? styles.barSorted : '', discarded ? styles.barDiscarded : '', found ? styles.barFound : ''].filter(Boolean).join(' ')} style={{ height: height + '%' }}><span>{value}</span></div>
                    <small>{index}</small>
                  </div>;
                })}
              </div>
            ) : <p className={styles.validation}>{step.type === 'invalid' ? step.message : t.invalid}</p>}
            <div className={styles.legend}>
              <span><i className={styles.legendCompare} />{t.compare}</span>
              <span><i className={styles.legendSorted} />{step.kind === 'search' ? t.status.found : t.sorted}</span>
            </div>
          </div>
        )}

        {step.kind === 'matrix' && (
          <div className={styles.visualPanel}>
            <div className={styles.visualHeading}><strong>{t.matrix}</strong><span>{t.step} {stepIndex + 1} {t.of} {steps.length}</span></div>
            <div className={styles.matrixWrap}>
              <table className={styles.distanceMatrix}>
                <thead><tr><th></th>{step.nodes.map((node) => <th key={node}>{node}</th>)}</tr></thead>
                <tbody>{step.matrix.map((row, i) => <tr key={step.nodes[i]}><th>{step.nodes[i]}</th>{row.map((value, j) => <td key={step.nodes[j]} className={step.row === i && step.column === j ? styles.matrixActive : ''}>{value === Infinity ? '∞' : value}</td>)}</tr>)}</tbody>
              </table>
            </div>
            <div className={styles.legend}><span><i className={styles.legendCompare} />{t.current}</span><span><i className={styles.legendSorted} />{t.via}: {step.via === null ? '—' : step.nodes[step.via]}</span></div>
          </div>
        )}

        {step.kind === 'graph' && (
          <div className={styles.visualPanel}>
            <div className={styles.visualHeading}><strong>{t.algorithms[algorithm]}</strong><span>{t.step} {stepIndex + 1} {t.of} {steps.length}</span></div>
            <GraphView step={step} t={t} algorithm={algorithm} />
          </div>
        )}

        <div className={styles.stepMessage} aria-live="polite" key={stepIndex}>
          <span className={styles.messageType}>{step.type === 'complete' ? t.done : step.type === 'found' ? t.status.found : step.type === 'start' ? t.initial : step.type === 'compare' ? t.compare : step.type === 'visit' ? t.visit : step.type === 'relax' ? t.relax : step.type === 'select' ? t.select : step.type === 'reject' ? t.reject : t.step}</span>
          <p>{step.message}</p>
        </div>

        <div className={styles.playback}>
          <div className={styles.progressTrack}><span style={{ width: (((stepIndex + 1) / steps.length) * 100) + '%' }} /></div>
          <div className={styles.playbackRow}>
            <div className={styles.transport}>
              <button type="button" onClick={reset} aria-label={t.reset} title={t.reset}>↺</button>
              <button type="button" onClick={previous} disabled={stepIndex === 0} aria-label={t.previous} title={t.previous}>←</button>
              <button type="button" className={styles.playButton} onClick={togglePlayback}>{isPlaying ? 'Ⅱ ' + t.pause : '▶ ' + t.play}</button>
              <button type="button" onClick={next} disabled={isLastStep} aria-label={t.next} title={t.next}>→</button>
            </div>
            <label className={styles.speedControl}>
              <span>{t.speed}</span>
              <input type="range" min="0.5" max="2.5" step="0.5" value={speed} onChange={(event) => setSpeed(Number(event.target.value))} />
              <strong>{speed.toFixed(1)}×</strong>
            </label>
          </div>
        </div>
      </div>

      <section className={styles.explanation}>
        <div><span className={styles.eyebrow}>{t.principle}</span><p>{description}</p></div>
        <div className={styles.explanationMeta}><span>{t.time} / {t.space}</span><strong>{complexity[0]} / {complexity[1]}</strong></div>
      </section>
    </section>
  );
}
