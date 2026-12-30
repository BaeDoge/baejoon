'use client';

import { useEffect, useMemo, useState } from 'react';
import styles from './AlgorithmVisualizer.module.css';

const DEFAULT_SORT_VALUES = '38, 15, 42, 8, 27, 34, 19';
const BINARY_VALUES = [4, 9, 13, 17, 21, 26, 31, 36, 42, 47, 53, 60];
const GRAPH_NODES = [
  { id: 'A', x: 180, y: 28 },
  { id: 'B', x: 88, y: 100 },
  { id: 'C', x: 272, y: 100 },
  { id: 'D', x: 35, y: 205 },
  { id: 'E', x: 140, y: 205 },
  { id: 'F', x: 225, y: 205 },
  { id: 'G', x: 325, y: 205 },
];
const GRAPH_EDGES = [['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'F'], ['E', 'G'], ['F', 'G']];
const GRAPH_ADJACENCY = {
  A: ['B', 'C'],
  B: ['A', 'D', 'E'],
  C: ['A', 'F'],
  D: ['B'],
  E: ['B', 'G'],
  F: ['C', 'G'],
  G: ['E', 'F'],
};

const TEXT = {
  ko: {
    eyebrow: 'ALGORITHM VISUALIZER',
    title: <>알고리즘의 흐름을<br /><span>눈으로 확인하기.</span></>,
    intro: '정렬, 탐색, 그래프 순회가 진행되는 과정을 한 단계씩 따라가 보세요.',
    modes: [{ id: 'sort', label: '정렬' }, { id: 'binary', label: '이진 탐색' }, { id: 'graph', label: '그래프 탐색' }],
    sort: '정렬 알고리즘', search: '찾을 값', traversal: '탐색 방식', values: '배열 값',
    valuesHint: '쉼표로 구분한 숫자 2~10개', run: '재생', pause: '일시정지', previous: '이전', next: '다음', reset: '처음으로',
    speed: '속도', step: '단계', of: '/', start: '시작', complete: '완료',
    compare: '비교', swap: '교환', visit: '방문', frontier: '대기', queue: '큐', stack: '스택',
    low: 'LOW', mid: 'MID', high: 'HIGH', current: '현재', found: '찾음', notFound: '찾지 못함',
    complexity: '시간 복잡도', space: '공간 복잡도', howItWorks: '동작 원리',
    sortNames: { bubble: '버블 정렬', selection: '선택 정렬', insertion: '삽입 정렬' },
    sortComplexity: {
      bubble: ['O(n²)', 'O(1)', '이웃한 두 값을 비교하고 순서가 맞지 않으면 교환합니다. 한 번 순회할 때마다 가장 큰 값이 오른쪽 끝으로 이동합니다.'],
      selection: ['O(n²)', 'O(1)', '정렬되지 않은 구간에서 가장 작은 값을 찾은 뒤 구간의 맨 앞과 교환합니다.'],
      insertion: ['O(n²)', 'O(1)', '현재 값을 앞쪽의 정렬된 구간에 삽입합니다. 필요한 만큼 큰 값을 오른쪽으로 밀어 공간을 만듭니다.'],
    },
    binaryInfo: '정렬된 배열의 가운데 값을 확인합니다. 찾는 값이 더 작으면 왼쪽, 더 크면 오른쪽 구간만 남겨 탐색 범위를 절반으로 줄입니다.',
    graphNames: { bfs: '너비 우선 탐색 (BFS)', dfs: '깊이 우선 탐색 (DFS)' },
    graphInfo: {
      bfs: '큐를 사용해 가까운 정점부터 방문합니다. 시작 정점에서 같은 거리에 있는 정점들을 먼저 처리합니다.',
      dfs: '스택을 사용해 한 경로를 가능한 깊게 따라갑니다. 더 방문할 이웃이 없으면 이전 정점으로 돌아옵니다.',
    },
    binaryFound: '값 {value}을(를) 인덱스 {index}에서 찾았습니다.',
    binaryMissing: '탐색 구간이 비어 있어 값 {value}을(를) 찾지 못했습니다.',
    sortDone: '모든 원소가 오름차순으로 정렬되었습니다.',
    graphDone: '시작 정점 A에서 도달할 수 있는 모든 정점을 방문했습니다.',
    invalidValues: '숫자를 2개 이상 입력해 주세요.',
    arrayLabel: '배열',
    sorted: '정렬 완료',
    activeRange: '탐색 구간',
    visitedOrder: '방문 순서',
    emptyFrontier: '비어 있음',
    initialMessage: '첫 단계부터 시작합니다.',
    complexityGraph: ['O(V + E)', 'O(V)'],
    binaryComplexity: ['O(log n)', 'O(1)'],
    graphNodes: '정점', graphEdges: '간선',
  },
  en: {
    eyebrow: 'ALGORITHM VISUALIZER',
    title: <>Follow an algorithm<br /><span>one step at a time.</span></>,
    intro: 'Watch sorting, searching, and graph traversal unfold one step at a time.',
    modes: [{ id: 'sort', label: 'Sorting' }, { id: 'binary', label: 'Binary search' }, { id: 'graph', label: 'Graph traversal' }],
    sort: 'Sorting algorithm', search: 'Target value', traversal: 'Traversal', values: 'Array values',
    valuesHint: 'Enter 2–10 numbers separated by commas', run: 'Play', pause: 'Pause', previous: 'Previous', next: 'Next', reset: 'Reset',
    speed: 'Speed', step: 'Step', of: '/', start: 'Start', complete: 'Complete',
    compare: 'Compare', swap: 'Swap', visit: 'Visit', frontier: 'Frontier', queue: 'Queue', stack: 'Stack',
    low: 'LOW', mid: 'MID', high: 'HIGH', current: 'Current', found: 'Found', notFound: 'Not found',
    complexity: 'Time complexity', space: 'Space complexity', howItWorks: 'How it works',
    sortNames: { bubble: 'Bubble sort', selection: 'Selection sort', insertion: 'Insertion sort' },
    sortComplexity: {
      bubble: ['O(n²)', 'O(1)', 'Compare adjacent values and swap them when they are out of order. After each pass, the largest remaining value moves to the end.'],
      selection: ['O(n²)', 'O(1)', 'Find the smallest value in the unsorted portion, then swap it into the first unsorted position.'],
      insertion: ['O(n²)', 'O(1)', 'Insert the current value into the sorted portion on its left, shifting larger values to make room.'],
    },
    binaryInfo: 'Inspect the middle value of a sorted array. Keep only the left or right half based on the comparison, reducing the search range by half each time.',
    graphNames: { bfs: 'Breadth-first search (BFS)', dfs: 'Depth-first search (DFS)' },
    graphInfo: {
      bfs: 'A queue visits nearby vertices first. Vertices at the same distance from the start are processed before deeper ones.',
      dfs: 'A stack follows one path as far as possible. When no unvisited neighbor remains, it returns to the previous vertex.',
    },
    binaryFound: 'Found {value} at index {index}.',
    binaryMissing: 'The search range is empty. {value} was not found.',
    sortDone: 'Every element is now sorted in ascending order.',
    graphDone: 'Every vertex reachable from A has been visited.',
    invalidValues: 'Enter at least two numbers.',
    arrayLabel: 'Array',
    sorted: 'Sorted',
    activeRange: 'Search range',
    visitedOrder: 'Visit order',
    emptyFrontier: 'Empty',
    initialMessage: 'Ready to start from the first step.',
    complexityGraph: ['O(V + E)', 'O(V)'],
    binaryComplexity: ['O(log n)', 'O(1)'],
    graphNodes: 'Vertices', graphEdges: 'Edges',
  },
};

function parseValues(input) {
  const values = input.split(/[,\s]+/).filter(Boolean).map(Number);
  if (values.length < 2 || values.length > 10 || values.some((value) => !Number.isFinite(value))) return null;
  return values;
}

function snapshotSort(array, type, message, active = [], sorted = []) {
  return { array: [...array], type, message, active: [...active], sorted: [...sorted] };
}

function createSortTrace(values, algorithm, text) {
  const array = [...values];
  const steps = [snapshotSort(array, 'start', text.initialMessage)];
  const sorted = new Set();
  const add = (type, message, active = []) => {
    steps.push(snapshotSort(array, type, message, active, [...sorted]));
  };

  if (algorithm === 'bubble') {
    for (let end = array.length - 1; end > 0; end -= 1) {
      for (let index = 0; index < end; index += 1) {
        add('compare', text.compare + ': ' + array[index] + ' ↔ ' + array[index + 1], [index, index + 1]);
        if (array[index] > array[index + 1]) {
          [array[index], array[index + 1]] = [array[index + 1], array[index]];
          add('swap', text.swap + ': ' + array[index] + ' ↔ ' + array[index + 1], [index, index + 1]);
        }
      }
      sorted.add(end);
      add('pass', text.sorted + ': ' + array[end]);
    }
  } else if (algorithm === 'selection') {
    for (let start = 0; start < array.length - 1; start += 1) {
      let minIndex = start;
      for (let index = start + 1; index < array.length; index += 1) {
        add('compare', text.compare + ': ' + array[minIndex] + ' ↔ ' + array[index], [minIndex, index]);
        if (array[index] < array[minIndex]) minIndex = index;
      }
      if (minIndex !== start) {
        [array[start], array[minIndex]] = [array[minIndex], array[start]];
        add('swap', text.swap + ': ' + array[start] + ' ↔ ' + array[minIndex], [start, minIndex]);
      }
      sorted.add(start);
      add('pass', text.sorted + ': ' + array[start]);
    }
  } else {
    for (let index = 1; index < array.length; index += 1) {
      const key = array[index];
      let cursor = index - 1;
      while (cursor >= 0) {
        add('compare', text.compare + ': ' + array[cursor] + ' ↔ ' + key, [cursor, cursor + 1]);
        if (array[cursor] <= key) break;
        array[cursor + 1] = array[cursor];
        add('move', text.swap + ': ' + array[cursor] + ' → ' + (cursor + 1), [cursor, cursor + 1]);
        cursor -= 1;
      }
      array[cursor + 1] = key;
      sorted.clear();
      for (let sortedIndex = 0; sortedIndex <= index; sortedIndex += 1) sorted.add(sortedIndex);
      add('insert', text.sorted + ': ' + key, [cursor + 1]);
    }
  }

  for (let index = 0; index < array.length; index += 1) sorted.add(index);
  steps.push(snapshotSort(array, 'complete', text.sortDone, [], [...sorted]));
  return steps;
}

function createBinaryTrace(targetValue, text) {
  const steps = [];
  let low = 0;
  let high = BINARY_VALUES.length - 1;
  let foundIndex = -1;
  steps.push({ type: 'range', low, high, mid: null, foundIndex, message: text.initialMessage });

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    steps.push({ type: 'compare', low, high, mid, foundIndex, message: text.compare + ': ' + BINARY_VALUES[mid] });
    if (BINARY_VALUES[mid] === targetValue) {
      foundIndex = mid;
      steps.push({ type: 'found', low, high, mid, foundIndex, message: text.binaryFound.replace('{value}', targetValue).replace('{index}', mid) });
      return steps;
    }
    if (BINARY_VALUES[mid] < targetValue) low = mid + 1;
    else high = mid - 1;
    steps.push({
      type: 'range', low, high, mid, foundIndex,
      message: low <= high ? text.activeRange + ': ' + (low + 1) + '–' + (high + 1) : text.binaryMissing.replace('{value}', targetValue),
    });
  }
  return steps;
}

function createGraphTrace(algorithm, text) {
  const steps = [];
  const isBfs = algorithm === 'bfs';
  const frontier = ['A'];
  const visited = [];
  const add = (type, current, message) => {
    steps.push({ type, current, visited: [...visited], frontier: [...frontier], message });
  };
  add('start', null, text.initialMessage);

  while (frontier.length) {
    const current = isBfs ? frontier.shift() : frontier.pop();
    if (visited.includes(current)) continue;
    visited.push(current);
    add('visit', current, text.visit + ': ' + current);

    const neighbors = isBfs ? GRAPH_ADJACENCY[current] : [...GRAPH_ADJACENCY[current]].reverse();
    for (const neighbor of neighbors) {
      if (visited.includes(neighbor) || frontier.includes(neighbor)) continue;
      frontier.push(neighbor);
      add('discover', current, text.frontier + ': ' + neighbor);
    }
  }
  add('complete', null, text.graphDone);
  return steps;
}

function Complexity({ label, value }) {
  return <div className={styles.complexityItem}><span>{label}</span><strong>{value}</strong></div>;
}

export default function AlgorithmVisualizer({ locale = 'ko' }) {
  const text = TEXT[locale] || TEXT.ko;
  const [mode, setMode] = useState('sort');
  const [sortAlgorithm, setSortAlgorithm] = useState('bubble');
  const [arrayInput, setArrayInput] = useState(DEFAULT_SORT_VALUES);
  const [targetInput, setTargetInput] = useState('36');
  const [graphAlgorithm, setGraphAlgorithm] = useState('bfs');
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const parsedValues = parseValues(arrayInput);
  const sortValues = parsedValues || [38, 15, 42, 8, 27, 34, 19];
  const targetValue = Number.parseInt(targetInput, 10);
  const safeTarget = Number.isFinite(targetValue) ? targetValue : 36;

  const steps = useMemo(() => {
    if (mode === 'sort') return createSortTrace(sortValues, sortAlgorithm, text);
    if (mode === 'binary') return createBinaryTrace(safeTarget, text);
    return createGraphTrace(graphAlgorithm, text);
  }, [mode, arrayInput, sortAlgorithm, safeTarget, graphAlgorithm, text]);

  const step = steps[Math.min(stepIndex, steps.length - 1)] || steps[0];
  const isLastStep = stepIndex >= steps.length - 1;

  useEffect(() => {
    if (!isPlaying || isLastStep) return undefined;
    const timer = window.setTimeout(() => {
      const nextStep = Math.min(stepIndex + 1, steps.length - 1);
      setStepIndex(nextStep);
      if (nextStep >= steps.length - 1) setIsPlaying(false);
    }, 1050 / speed);
    return () => window.clearTimeout(timer);
  }, [isPlaying, isLastStep, stepIndex, steps.length, speed]);

  function changeMode(nextMode) {
    setIsPlaying(false);
    setStepIndex(0);
    setMode(nextMode);
  }

  function resetTrace() {
    setIsPlaying(false);
    setStepIndex(0);
  }

  function previousStep() {
    setIsPlaying(false);
    setStepIndex((current) => Math.max(0, current - 1));
  }

  function nextStep() {
    setIsPlaying(false);
    setStepIndex((current) => Math.min(current + 1, steps.length - 1));
  }

  function togglePlayback() {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (isLastStep) setStepIndex(0);
    setIsPlaying(true);
  }

  function updateSortSettings(update) {
    setIsPlaying(false);
    setStepIndex(0);
    update();
  }

  const sortComplexity = text.sortComplexity[sortAlgorithm];
  const complexity = mode === 'sort'
    ? sortComplexity.slice(0, 2)
    : mode === 'binary' ? text.binaryComplexity : text.complexityGraph;
  const explanation = mode === 'sort'
    ? sortComplexity[2]
    : mode === 'binary' ? text.binaryInfo : text.graphInfo[graphAlgorithm];

  return (
    <section className={styles.page}>
      <header className={styles.hero}>
        <span className={styles.eyebrow}>{text.eyebrow}</span>
        <h1>{text.title}</h1>
        <p>{text.intro}</p>
      </header>

      <div className={styles.workspace}>
        <div className={styles.modeTabs} role="tablist" aria-label={locale === 'en' ? 'Algorithm type' : '알고리즘 유형'}>
          {text.modes.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={mode === item.id}
              className={mode === item.id ? styles.activeTab : ''}
              onClick={() => changeMode(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className={styles.toolbar}>
          {mode === 'sort' && <>
            <label className={styles.field}>
              <span>{text.sort}</span>
              <select value={sortAlgorithm} onChange={(event) => updateSortSettings(() => setSortAlgorithm(event.target.value))}>
                <option value="bubble">{text.sortNames.bubble}</option>
                <option value="selection">{text.sortNames.selection}</option>
                <option value="insertion">{text.sortNames.insertion}</option>
              </select>
            </label>
            <label className={styles.field + ' ' + styles.arrayField}>
              <span>{text.values}</span>
              <input
                value={arrayInput}
                onChange={(event) => updateSortSettings(() => setArrayInput(event.target.value))}
                aria-label={text.values}
                aria-invalid={!parsedValues}
                placeholder={text.valuesHint}
              />
            </label>
          </>}
          {mode === 'binary' && <label className={styles.field}>
            <span>{text.search}</span>
            <input type="number" value={targetInput} onChange={(event) => updateSortSettings(() => setTargetInput(event.target.value))} />
          </label>}
          {mode === 'graph' && <label className={styles.field}>
            <span>{text.traversal}</span>
            <select value={graphAlgorithm} onChange={(event) => updateSortSettings(() => setGraphAlgorithm(event.target.value))}>
              <option value="bfs">{text.graphNames.bfs}</option>
              <option value="dfs">{text.graphNames.dfs}</option>
            </select>
          </label>}
          <div className={styles.complexity}>
            <Complexity label={text.complexity} value={complexity[0]} />
            <Complexity label={text.space} value={complexity[1]} />
          </div>
        </div>

        {mode === 'sort' && (
          <div className={styles.visualPanel}>
            <div className={styles.visualHeading}>
              <strong>{text.arrayLabel}</strong>
              <span>{text.step} {stepIndex + 1} {text.of} {steps.length}</span>
            </div>
            {parsedValues ? (
              <div className={styles.bars} role="img" aria-label={locale === 'en' ? 'Array values shown as bars' : '막대로 표현한 배열 값'}>
                {step.array.map((value, index) => {
                  const maxValue = Math.max(...step.array.map((item) => Math.abs(item)), 1);
                  const height = Math.max(12, Math.round((Math.abs(value) / maxValue) * 100));
                  const active = step.active.includes(index);
                  const sorted = step.sorted.includes(index) || step.type === 'complete';
                  return <div className={styles.barColumn} key={index}>
                    <div className={[
                      styles.bar,
                      active ? styles.barActive : '',
                      sorted ? styles.barSorted : '',
                    ].filter(Boolean).join(' ')} style={{ height: height + '%' }}>
                      <span>{value}</span>
                    </div>
                    <small>{index}</small>
                  </div>;
                })}
              </div>
            ) : <p className={styles.validation}>{text.invalidValues}</p>}
            <div className={styles.legend}>
              <span><i className={styles.legendCompare} />{text.compare}</span>
              <span><i className={styles.legendSorted} />{text.sorted}</span>
            </div>
          </div>
        )}

        {mode === 'binary' && (
          <div className={styles.visualPanel}>
            <div className={styles.visualHeading}>
              <strong>{text.arrayLabel}</strong>
              <span>{text.step} {stepIndex + 1} {text.of} {steps.length}</span>
            </div>
            <div className={styles.binaryArray}>
              {BINARY_VALUES.map((value, index) => {
                const inRange = index >= step.low && index <= step.high;
                const isMid = index === step.mid;
                const isFound = index === step.foundIndex;
                return <div key={value} className={[
                  styles.binaryCell,
                  !inRange ? styles.binaryDiscarded : '',
                  isMid ? styles.binaryMid : '',
                  isFound ? styles.binaryFound : '',
                ].filter(Boolean).join(' ')}>
                  <small>{index}</small><strong>{value}</strong>
                </div>;
              })}
            </div>
            <div className={styles.rangeLabels}>
              <span>{text.low}: {step.low + 1 > BINARY_VALUES.length ? '—' : step.low + 1}</span>
              <span>{text.mid}: {step.mid === null ? '—' : step.mid + 1}</span>
              <span>{text.high}: {step.high < 0 ? '—' : step.high + 1}</span>
            </div>
            <div className={styles.legend}>
              <span><i className={styles.legendCompare} />{text.mid}</span>
              <span><i className={styles.legendSorted} />{text.found}</span>
            </div>
          </div>
        )}

        {mode === 'graph' && (
          <div className={styles.visualPanel}>
            <div className={styles.visualHeading}>
              <strong>{text.graphNames[graphAlgorithm]}</strong>
              <span>{text.step} {stepIndex + 1} {text.of} {steps.length}</span>
            </div>
            <div className={styles.graphCanvas}>
              <svg viewBox="0 0 360 245" role="img" aria-label={locale === 'en' ? 'Seven-vertex graph' : '정점 7개로 구성된 그래프'}>
                {GRAPH_EDGES.map(([from, to]) => {
                  const a = GRAPH_NODES.find((node) => node.id === from);
                  const b = GRAPH_NODES.find((node) => node.id === to);
                  return <line key={from + to} x1={a.x} y1={a.y} x2={b.x} y2={b.y} className={styles.graphEdge} />;
                })}
                {GRAPH_NODES.map((node) => {
                  const visited = step.visited.includes(node.id);
                  const queued = step.frontier.includes(node.id);
                  const current = step.current === node.id;
                  const nodeClass = current ? styles.graphCurrent : visited ? styles.graphVisited : queued ? styles.graphQueued : styles.graphNode;
                  return <g key={node.id}>
                    <circle cx={node.x} cy={node.y} r="21" className={nodeClass} />
                    <text x={node.x} y={node.y + 5} className={styles.graphNodeLabel}>{node.id}</text>
                  </g>;
                })}
              </svg>
            </div>
            <div className={styles.graphStatus}>
              <div><span>{text.visitedOrder}</span><strong>{step.visited.join(' → ') || '—'}</strong></div>
              <div><span>{graphAlgorithm === 'bfs' ? text.queue : text.stack}</span><strong>{step.frontier.join(' · ') || text.emptyFrontier}</strong></div>
            </div>
            <div className={styles.legend}>
              <span><i className={styles.legendCompare} />{text.current}</span>
              <span><i className={styles.legendSorted} />{text.visit}</span>
              <span><i className={styles.legendFrontier} />{text.frontier}</span>
            </div>
          </div>
        )}

        <div className={styles.stepMessage} aria-live="polite">
          <span className={styles.messageType}>{step.type === 'complete' || step.type === 'found' ? text.complete : step.type === 'start' ? text.start : step.type === 'compare' ? text.compare : step.type === 'visit' ? text.visit : step.type === 'swap' || step.type === 'move' ? text.swap : text.step}</span>
          <p>{step.message}</p>
        </div>

        <div className={styles.playback}>
          <div className={styles.progressTrack}><span style={{ width: (((stepIndex + 1) / steps.length) * 100) + '%' }} /></div>
          <div className={styles.playbackRow}>
            <div className={styles.transport}>
              <button type="button" onClick={resetTrace} aria-label={text.reset} title={text.reset}>↺</button>
              <button type="button" onClick={previousStep} disabled={stepIndex === 0} aria-label={text.previous} title={text.previous}>←</button>
              <button type="button" className={styles.playButton} onClick={togglePlayback}>{isPlaying ? 'Ⅱ ' + text.pause : '▶ ' + text.run}</button>
              <button type="button" onClick={nextStep} disabled={isLastStep} aria-label={text.next} title={text.next}>→</button>
            </div>
            <label className={styles.speedControl}>
              <span>{text.speed}</span>
              <input type="range" min="0.5" max="2" step="0.5" value={speed} onChange={(event) => setSpeed(Number(event.target.value))} />
              <strong>{speed.toFixed(1)}×</strong>
            </label>
          </div>
        </div>
      </div>

      <section className={styles.explanation}>
        <div>
          <span className={styles.eyebrow}>{text.howItWorks}</span>
          <p>{explanation}</p>
        </div>
        {mode === 'binary' && <div className={styles.explanationMeta}><span>{text.search}</span><strong>{safeTarget}</strong></div>}
        {mode === 'graph' && <div className={styles.explanationMeta}><span>{text.graphNodes} / {text.graphEdges}</span><strong>7 / 7</strong></div>}
      </section>
    </section>
  );
}
