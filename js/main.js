// 화면 그리기만 한다. 거르기 · 세기 계산은 works.js 의 순수 함수에 맡겨 따로 테스트한다.
import { KINDS, WORKS, filterWorks, countByKind } from './works.js';
import { postHash } from './posts.js';

const tabs = document.querySelector('#work-tabs');
const grid = document.querySelector('#work-grid');

function renderTabs(active) {
  const counts = countByKind(WORKS);
  tabs.innerHTML = '';
  for (const k of KINDS) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tab';
    b.textContent = `${k.label} ${counts[k.id] ?? 0}`;
    b.setAttribute('aria-pressed', String(k.id === active));
    b.addEventListener('click', () => show(k.id));
    tabs.append(b);
  }
}

function renderGrid(kind) {
  const list = filterWorks(WORKS, kind);
  grid.innerHTML = '';
  if (list.length === 0) {
    grid.innerHTML = '<p class="empty">아직 여기엔 꾸민 게 없어요.</p>';
    return;
  }
  list.forEach((w, i) => {
    const a = document.createElement('a');
    a.className = `card card-${w.kind} ${i % 2 ? 'tilt-r' : 'tilt-l'}`;
    if (w.post) {
      // 사이트 안 게시글 창(story.js)으로 연다 — 인스타가 비공개여도 볼 수 있게
      a.href = postHash(w.post);
    } else {
      a.href = w.url;
      a.target = '_blank';
      a.rel = 'noopener';
    }
    // textContent 로만 넣어 데이터에 꺾쇠가 섞여도 HTML 로 해석되지 않게 한다
    const emoji = document.createElement('span');
    emoji.className = 'card-emoji';
    emoji.textContent = w.emoji;
    const title = document.createElement('strong');
    title.className = 'card-title';
    title.textContent = w.title;
    const tag = document.createElement('span');
    tag.className = 'card-tag';
    tag.textContent = w.tag;
    a.append(emoji, title, tag);
    grid.append(a);
  });
}

function show(kind) {
  renderTabs(kind);
  renderGrid(kind);
}

show('all');
