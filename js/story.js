// 게시글 창: 인스타 스토리처럼 위에 진행 막대, 사진 왼쪽/오른쪽을 누르면 앞/뒤 글로 넘어간다.
// 주소가 '#post-코드' 가 되면 열린다. 그래서 게시글 카드든 '꾸민 것들' 카드든 링크만 걸면 된다.
import { POSTS, postImage, latestPosts, formatDate, postHash, indexFromHash, stepIndex } from './posts.js';
import { POST_TEXTS } from './post-texts.js';

const order = latestPosts(POSTS);
const dialog = document.querySelector('#story');
const bars = dialog.querySelector('.story-bars');
const img = dialog.querySelector('.story-img');
const title = dialog.querySelector('.story-title');
const date = dialog.querySelector('.story-date');
const text = dialog.querySelector('.story-text');
let current = -1;

function render(i) {
  const post = order[i];
  current = i;
  bars.innerHTML = '';
  order.forEach((_, n) => {
    const bar = document.createElement('span');
    bar.className = n < i ? 'done' : n === i ? 'now' : '';
    bars.append(bar);
  });
  img.src = postImage(post.code);
  img.alt = post.title;
  title.textContent = post.title;
  date.dateTime = post.date;
  date.textContent = formatDate(post.date);
  // 본문이 없으면 한 줄 설명이라도 보여 준다
  text.textContent = POST_TEXTS[post.code] ?? post.summary;
  text.scrollTop = 0;
  history.replaceState(null, '', postHash(post.code));
}

function open(i) {
  render(i);
  if (!dialog.open) dialog.showModal();
}

function close() {
  current = -1;
  if (dialog.open) dialog.close();
  // 주소의 '#post-…' 를 지워, 새로고침해도 창이 다시 뜨지 않게 한다
  history.replaceState(null, '', location.pathname + location.search);
}

function go(delta) {
  const next = stepIndex(current, delta, order.length);
  if (next === -1) close();
  else render(next);
}

function openFromHash() {
  const i = indexFromHash(location.hash, order);
  if (i !== -1) open(i);
}

dialog.querySelector('.story-prev').addEventListener('click', () => go(-1));
dialog.querySelector('.story-next').addEventListener('click', () => go(1));
dialog.querySelector('.story-close').addEventListener('click', close);
dialog.addEventListener('cancel', (e) => { e.preventDefault(); close(); }); // Esc
// 창 바깥(어두운 곳)을 누르면 닫는다
dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
dialog.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') go(-1);
  if (e.key === 'ArrowRight') go(1);
});

window.addEventListener('hashchange', openFromHash);
openFromHash();
