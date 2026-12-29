import assert from 'node:assert/strict';
import { getPostCategorySignals } from '../lib/content-category.mjs';

assert.deepEqual(
  getPostCategorySignals({ title: '[코딩테스트] Two Sum', tag: 'Algorithm' }),
  { titleCategory: 'algorithm', tagCategory: 'algorithm', inferredCategory: 'algorithm' }
);

assert.deepEqual(
  getPostCategorySignals({ title: '[논문 리뷰] Retrieval-Augmented Generation', tag: 'Paper Review' }),
  { titleCategory: 'paper', tagCategory: 'paper', inferredCategory: 'paper' }
);

assert.deepEqual(
  getPostCategorySignals({ title: '[오픈소스 분석] Example Repo', tag: 'Troubleshooting' }),
  { titleCategory: 'opensource', tagCategory: 'troubleshooting', inferredCategory: 'opensource' }
);

assert.deepEqual(
  getPostCategorySignals({ title: 'Untyped draft', tag: 'Other' }),
  { titleCategory: null, tagCategory: null, inferredCategory: null }
);

console.log('Content category classification tests passed.');
