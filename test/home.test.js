// 홈 화면에 꼭 있어야 할 것들이 빠지지 않았는지 HTML 글자로 확인한다(브라우저 없이 빠르게).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('한국어 문서이고 모바일 화면 폭을 따른다', () => {
  assert.match(html, /<html lang="ko">/);
  assert.match(html, /name="viewport" content="width=device-width/);
});

test('사이트 이름과 소개 문장이 있다', () => {
  assert.match(html, /<title>후지 프로젝트<\/title>/);
  assert.match(html, /재미있는 일/);
  assert.match(html, /꾸밉니다/);
});

test('홈 섹션과 그곳으로 가는 메뉴가 있다', () => {
  assert.match(html, /<section id="home"/);
  assert.match(html, /href="#home"/);
});

test('제목은 히피체, 본문은 스스로넷 손글씨체를 쓴다', () => {
  const css = readFileSync(new URL('../css/style.css', import.meta.url), 'utf8');
  assert.match(css, /--font-hand: 'Hippie'/);
  assert.match(css, /--font-body: 'SSRONETHandwritten'/);
  assert.match(css, /hippie_히피체\.woff2/);
  assert.match(css, /SSRONETHandwritten\.woff2/);
});

test('홈에 손 흔드는 콧물이 GIF 가 설명과 함께 있고, 움직임 줄이기 설정엔 원본 그림을 쓴다', () => {
  assert.match(html, /<img class="mascot" src="images\/kotmuli-wave\.gif" alt="[^"]*콧물이"/);
  assert.match(html, /<source srcset="images\/kotmuli\.jpg" media="\(prefers-reduced-motion: reduce\)">/);
});
