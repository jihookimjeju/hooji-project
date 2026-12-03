import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { POSTS, FIRST_SHOWN, postUrl, latestPosts } from '../js/posts.js';

test('게시글마다 인스타 주소 글자와 날짜가 있고 겹치지 않는다', () => {
  for (const p of POSTS) {
    assert.match(p.code, /^[\w-]+$/, p.code);
    assert.match(p.date, /^\d{4}-\d{2}-\d{2}$/, p.code);
  }
  assert.equal(new Set(POSTS.map((p) => p.code)).size, POSTS.length);
});

test('게시글 주소를 만든다', () => {
  assert.equal(postUrl('abc_1-2'), 'https://www.instagram.com/p/abc_1-2/');
});

test('최신 글부터 원하는 만큼만 돌려주고 원본은 그대로 둔다', () => {
  const posts = [
    { code: 'a', date: '2025-01-01' },
    { code: 'c', date: '2026-03-01' },
    { code: 'b', date: '2026-01-01' },
  ];
  assert.deepEqual(latestPosts(posts, 2).map((p) => p.code), ['c', 'b']);
  assert.equal(posts[0].code, 'a');
  assert.deepEqual(latestPosts([], 3), []);
});

test('처음엔 일부만 보이고 나머지는 더 보기로 연다', () => {
  assert.ok(FIRST_SHOWN < POSTS.length);
});

test('화면에 게시글 섹션 · 메뉴 · 더 보기 버튼 · 임베드 스크립트가 있다', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<section id="posts"/);
  assert.match(html, /href="#posts"/);
  assert.match(html, /id="post-more"/);
  assert.match(html, /instagram\.com\/embed\.js/);
});
