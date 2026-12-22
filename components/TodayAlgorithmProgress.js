"use client";

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';

const STORAGE_KEY = 'baejoon:algorithm-progress:v1';

function koreaDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function shiftDate(dateKey, days) {
  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return date.toISOString().slice(0, 10);
}

function getStreak(activity) {
  const activeDays = new Set(Object.keys(activity || {}).filter((day) => (activity[day] || []).length));
  const today = koreaDateKey();
  let cursor = activeDays.has(today) ? today : shiftDate(today, -1);
  let streak = 0;
  while (activeDays.has(cursor)) {
    streak += 1;
    cursor = shiftDate(cursor, -1);
  }
  return streak;
}

function readProgress() {
  try {
    const value = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      solved: Array.isArray(value.solved) ? value.solved.filter((slug) => typeof slug === 'string') : [],
      activity: value.activity && typeof value.activity === 'object' ? value.activity : {},
    };
  } catch {
    return { solved: [], activity: {} };
  }
}

export default function TodayAlgorithmProgress({ challenges = [], locale = 'ko' }) {
  const isEnglish = locale === 'en';
  const [progress, setProgress] = useState({ solved: [], activity: {} });
  const [difficulty, setDifficulty] = useState('all');
  const [topic, setTopic] = useState('all');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Hydrate private browser-only progress after the server-rendered initial state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(readProgress());
    setReady(true);
  }, []);

  const difficulties = useMemo(
    () => [...new Set(challenges.map((item) => item.difficulty).filter(Boolean))].sort((a, b) => ['Easy', 'Medium', 'Hard'].indexOf(a) - ['Easy', 'Medium', 'Hard'].indexOf(b)),
    [challenges]
  );
  const topics = useMemo(
    () => [...new Set(challenges.flatMap((item) => item.topics || []).filter(Boolean))].sort((a, b) => a.localeCompare(b)),
    [challenges]
  );
  const filtered = useMemo(
    () => challenges.filter((item) =>
      (difficulty === 'all' || item.difficulty === difficulty) &&
      (topic === 'all' || (item.topics || []).includes(topic))
    ),
    [challenges, difficulty, topic]
  );

  const solved = new Set(progress.solved);
  const completedToday = progress.activity[koreaDateKey()]?.length || 0;
  const streak = getStreak(progress.activity);
  const labels = isEnglish ? {
    title: 'Practice tracker',
    description: 'Keep a small record of the problems you have completed.',
    solved: 'Solved',
    streak: 'Day streak',
    today: 'Today',
    difficulty: 'Difficulty',
    topic: 'Topic',
    all: 'All',
    emptyDifficulty: 'No difficulty data yet',
    emptyTopic: 'No topic data yet',
    solvedButton: 'Solved',
    markSolved: 'Mark solved',
    view: 'Open solution',
    noResults: 'No problems match these filters.',
  } : {
    title: '학습 기록',
    description: '푼 문제를 표시하고 학습 흐름을 이어가세요.',
    solved: '푼 문제',
    streak: '연속 학습일',
    today: '오늘',
    difficulty: '난이도',
    topic: '유형',
    all: '전체',
    emptyDifficulty: '난이도 정보 없음',
    emptyTopic: '유형 정보 없음',
    solvedButton: '풀이 완료',
    markSolved: '풀었어요',
    view: '해설 보기',
    noResults: '선택한 조건에 해당하는 문제가 없습니다.',
  };

  function toggleSolved(slug) {
    const nextSolved = new Set(progress.solved);
    const nextActivity = { ...progress.activity };
    const today = koreaDateKey();
    const todaySolved = new Set(nextActivity[today] || []);
    if (nextSolved.has(slug)) {
      nextSolved.delete(slug);
      todaySolved.delete(slug);
    } else {
      nextSolved.add(slug);
      todaySolved.add(slug);
    }
    if (todaySolved.size) nextActivity[today] = [...todaySolved];
    else delete nextActivity[today];

    const next = { solved: [...nextSolved], activity: nextActivity };
    setProgress(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  return (
    <section className="today-progress" aria-labelledby="today-progress-title">
      <div className="today-progress-head">
        <div>
          <span className="eyebrow">{isEnglish ? 'YOUR LEARNING LOG' : 'YOUR LEARNING LOG'}</span>
          <h3 id="today-progress-title">{labels.title}</h3>
          <p>{labels.description}</p>
        </div>
        <div className="today-progress-stats">
          <span><strong>{ready ? progress.solved.length : '—'}</strong><small>{labels.solved}</small></span>
          <span><strong>{ready ? streak : '—'}</strong><small>{labels.streak}</small></span>
          <span><strong>{ready ? completedToday : '—'}</strong><small>{labels.today}</small></span>
        </div>
      </div>

      <div className="today-progress-filters">
        <label>
          <span>{labels.difficulty}</span>
          <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)} disabled={!difficulties.length}>
            <option value="all">{difficulties.length ? labels.all : labels.emptyDifficulty}</option>
            {difficulties.map((item) => <option value={item} key={item}>{item}</option>)}
          </select>
        </label>
        <label>
          <span>{labels.topic}</span>
          <select value={topic} onChange={(event) => setTopic(event.target.value)} disabled={!topics.length}>
            <option value="all">{topics.length ? labels.all : labels.emptyTopic}</option>
            {topics.map((item) => <option value={item} key={item}>{item}</option>)}
          </select>
        </label>
      </div>

      <div className="today-progress-list">
        {filtered.slice(0, 8).map((item) => {
          const isSolved = solved.has(item.slug);
          return (
            <div className={`today-progress-row ${isSolved ? 'is-solved' : ''}`} key={item.slug}>
              <div className="today-progress-row-main">
                <Link href={`/${locale === 'en' ? 'en/' : ''}algorithm/${item.slug}`}>{item.title}</Link>
                <span>{[item.difficulty, ...(item.topics || []).slice(0, 3)].filter(Boolean).join(' · ') || item.publishedAt}</span>
              </div>
              <div className="today-progress-row-actions">
                <Link href={`/${locale === 'en' ? 'en/' : ''}algorithm/${item.slug}`}>{labels.view}</Link>
                <button type="button" onClick={() => toggleSolved(item.slug)} disabled={!ready} aria-pressed={isSolved}>
                  {isSolved ? `✓ ${labels.solvedButton}` : labels.markSolved}
                </button>
              </div>
            </div>
          );
        })}
        {!filtered.length && <p className="today-progress-empty">{labels.noResults}</p>}
      </div>
    </section>
  );
}
