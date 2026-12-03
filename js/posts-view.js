// 게시글 칸 그리기: 사이트에 둔 사진 + 제목 + 한 줄 설명을 폴라로이드 카드로 보여 준다.
import { POSTS, FIRST_SHOWN, postImage, latestPosts, formatDate, postHash } from './posts.js';

const grid = document.querySelector('#post-grid');
const more = document.querySelector('#post-more');

function card(post, i) {
  // 누르면 게시글 창(story.js)이 열리도록 '#post-코드' 로 잇는다
  const fig = document.createElement('a');
  fig.href = postHash(post.code);
  fig.className = `polaroid ${i % 2 ? 'tilt-r' : 'tilt-l'}`;
  const img = document.createElement('img');
  img.src = postImage(post.code);
  img.alt = post.title;
  img.loading = 'lazy';
  img.width = 640;
  img.height = 640;
  const cap = document.createElement('span');
  cap.className = 'polaroid-cap';
  // textContent 로만 넣어 글에 꺾쇠가 섞여도 HTML 로 해석되지 않게 한다
  const title = document.createElement('strong');
  title.textContent = post.title;
  const summary = document.createElement('span');
  summary.className = 'polaroid-summary';
  summary.textContent = post.summary;
  const date = document.createElement('time');
  date.dateTime = post.date;
  date.textContent = formatDate(post.date);
  cap.append(title, summary, date);
  fig.append(img, cap);
  return fig;
}

// 이미 보이는 카드는 그대로 두고 뒤에 이어 붙인다
let shown = 0;
function showUpTo(count) {
  latestPosts(POSTS, count).slice(shown).forEach((p, i) => grid.append(card(p, shown + i)));
  shown = Math.min(count, POSTS.length);
  more.hidden = shown >= POSTS.length;
}

more.addEventListener('click', () => showUpTo(POSTS.length));
showUpTo(FIRST_SHOWN);
