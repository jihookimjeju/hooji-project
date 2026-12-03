// 게시글 칸 그리기. 인스타 embed.js 가 blockquote 를 실제 게시글로 바꿔 준다.
// embed.js 를 못 불러와도(인터넷 끊김 등) blockquote 안의 '인스타에서 보기' 링크는 남는다.
import { POSTS, FIRST_SHOWN, postUrl, latestPosts } from './posts.js';

const grid = document.querySelector('#post-grid');
const more = document.querySelector('#post-more');

function embed(post) {
  const q = document.createElement('blockquote');
  q.className = 'instagram-media';
  q.dataset.instgrmPermalink = postUrl(post.code);
  q.dataset.instgrmVersion = '14';
  const a = document.createElement('a');
  a.href = postUrl(post.code);
  a.target = '_blank';
  a.rel = 'noopener';
  a.textContent = `📷 인스타에서 보기 (${post.date})`;
  q.append(a);
  return q;
}

// 이미 보이는 게시글은 다시 그리지 않고 뒤에 이어 붙인다(다시 그리면 인스타 칸이 납작하게 깨진다)
let shown = 0;
function showUpTo(count) {
  for (const p of latestPosts(POSTS, count).slice(shown)) grid.append(embed(p));
  shown = Math.min(count, POSTS.length);
  window.instgrm?.Embeds.process();
  more.hidden = shown >= POSTS.length;
}

more.addEventListener('click', () => showUpTo(POSTS.length));
showUpTo(FIRST_SHOWN);
