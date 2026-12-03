import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { POSTS, FIRST_SHOWN, postImage, latestPosts, formatDate } from '../js/posts.js';

test('게시글마다 주소 글자 · 날짜 · 제목 · 설명이 있고 겹치지 않는다', () => {
  for (const p of POSTS) {
    assert.match(p.code, /^[\w-]+$/, p.code);
    assert.match(p.date, /^\d{4}-\d{2}-\d{2}$/, p.code);
    assert.ok(p.title.trim() && p.summary.trim(), p.code);
  }
  assert.equal(new Set(POSTS.map((p) => p.code)).size, POSTS.length);
});

test('계정이 비공개여도 보이게 모든 사진이 사이트 안에 있다', () => {
  for (const p of POSTS) {
    assert.match(postImage(p.code), /^images\/posts\//);
    assert.ok(existsSync(new URL(`../${postImage(p.code)}`, import.meta.url)), `사진 없음: ${p.code}`);
  }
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

test('날짜를 점으로 잇는다', () => {
  assert.equal(formatDate('2026-11-19'), '2026.11.19');
});

test('처음엔 일부만 보이고 나머지는 더 보기로 연다', () => {
  assert.ok(FIRST_SHOWN < POSTS.length);
});

test('화면에 게시글 섹션 · 메뉴 · 더 보기가 있고 인스타 임베드에 기대지 않는다', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<section id="posts"/);
  assert.match(html, /href="#posts"/);
  assert.match(html, /id="post-more"/);
  assert.doesNotMatch(html, /instagram\.com\/embed\.js/);
});

test('모든 게시글에 본문이 있다', async () => {
  const { POST_TEXTS } = await import('../js/post-texts.js');
  for (const p of POSTS) assert.ok(POST_TEXTS[p.code]?.trim(), `본문 없음: ${p.code}`);
});

test('게시글 창 주소 #post-코드 를 만들고 다시 순서로 읽는다', async () => {
  const { postHash, indexFromHash } = await import('../js/posts.js');
  const posts = [{ code: 'a' }, { code: 'b-1' }];
  assert.equal(postHash('b-1'), '#post-b-1');
  assert.equal(indexFromHash('#post-b-1', posts), 1);
  assert.equal(indexFromHash('#post-없음', posts), -1);
  assert.equal(indexFromHash('#posts', posts), -1);
  assert.equal(indexFromHash('', posts), -1);
});

test('스토리 넘기기: 처음 앞은 처음에 머물고, 마지막 다음은 닫기(-1)', async () => {
  const { stepIndex } = await import('../js/posts.js');
  assert.equal(stepIndex(0, 1, 3), 1);
  assert.equal(stepIndex(0, -1, 3), 0);
  assert.equal(stepIndex(2, 1, 3), -1);
  assert.equal(stepIndex(2, -1, 3), 1);
});

test('화면에 게시글 창과 그 스크립트가 있다', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<dialog id="story"/);
  assert.match(html, /aria-label="이전 글"/);
  assert.match(html, /aria-label="다음 글"/);
  assert.match(html, /src="js\/story\.js"/);
});

test('게시글 본문에 다른 사람의 인스타 계정(@아이디)이 없다', async () => {
  const { POST_TEXTS } = await import('../js/post-texts.js');
  for (const [code, text] of Object.entries(POST_TEXTS)) {
    assert.doesNotMatch(text, /@[A-Za-z0-9._]{2,}/, code);
  }
});

test('게시글 묶음 제목은 "재미있는 프로젝트"다', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<span class="marker">재미있는 프로젝트<\/span>/);
});
