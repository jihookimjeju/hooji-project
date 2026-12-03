// 인스타 게시글 목록. 계정을 비공개로 바꿔도 보이도록 사진은 images/posts/<code>.jpg 로 사이트에 직접 둔다.
// 사진은 인스타 원본(자르지 않은 것)을 긴 쪽 1080px 로만 줄여 넣었다.
// 제목은 게시글 첫 줄, 설명은 게시글을 한 줄로 줄인 것. 새 글은 사진을 넣고 여기 한 줄 더하면 된다.
export const POSTS = [
  { code: 'Df7UZEUmELT', date: '2026-11-19', title: '적도로 보내는 편지', summary: '에콰도르에 사는 사람과 손글씨 편지를 주고받는 펜팔 프로젝트' },
  { code: 'DfR_bWeubik', date: '2026-11-03', title: '치이카와 포틀럭 파티', summary: '치이카와 음식을 나눠 먹으며 수다 떠는 파티' },
  { code: 'DeEzdaemCM2', date: '2026-10-04', title: '노릇노릇 토스트를 먹자! 후기', summary: '토스트아웃을 막을 나만의 레시피를 나눈 시간' },
  { code: 'DdeKEQ5hiCH', date: '2026-09-19', title: '백일기장', summary: '100일 동안 쓴 일기로 내년 일기장 표지 만들기' },
  { code: 'DcQeu-gGO6H', date: '2026-08-20', title: '노릇노릇 토스트를 먹자!', summary: '무기력하고 피곤한 토스트들을 위한 빵 냄새 나는 모임' },
  { code: 'DbkJBzLGALT', date: '2026-08-02', title: '소소대', summary: '소중한 걸 소중하게 대하는 미션 노트' },
  { code: 'DbgVNNeAWg9', date: '2026-08-01', title: '추억을 정리합니다', summary: '갤러리와 메일을 정리하며 추억에 빠지는 시간' },
  { code: 'Dac64peptm5', date: '2026-07-06', title: '미루기를 미루기 클럽 2', summary: '미뤄 온 일을 함께 해치우는 미미클럽 시즌 2' },
  { code: 'DY6iHbtyEw7', date: '2026-05-29', title: '당신의 매력을 찾아드립니다', summary: '작고 소중한 매력을 함께 찾아 주는 프로그램' },
  { code: 'DUinOxykhDy', date: '2026-02-09', title: '토마토를 위한 파티', summary: '부끄러운 것들을 같이 이야기해 보는 파티' },
  { code: 'DTC2Y7-ksU2', date: '2026-01-03', title: '패션독서 모임', summary: '책을 들고 다니는 모습을 나누는 독서 모임' },
  { code: 'DHDq9swSQZ_', date: '2025-03-11', title: '후달리글', summary: '후지가 달리면서 떠올린 생각들을 적은 글' },
];

export const FIRST_SHOWN = 6;

export function postImage(code) {
  return `images/posts/${code}.jpg`;
}

// 최신 글이 먼저. 원본 배열은 건드리지 않는다.
export function latestPosts(posts, count = posts.length) {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count);
}

// 게시글 창은 주소 끝 '#post-코드' 로 연다. 카드 어디서 눌러도 같은 방식이라 서로 몰라도 된다.
export function postHash(code) {
  return `#post-${code}`;
}

// '#post-코드' → 그 게시글의 순서(못 찾으면 -1)
export function indexFromHash(hash, posts) {
  if (!hash.startsWith('#post-')) return -1;
  let code;
  try {
    code = decodeURIComponent(hash.slice('#post-'.length));
  } catch {
    return -1; // '%' 가 잘못 붙은 주소 등
  }
  return posts.findIndex((p) => p.code === code);
}

// 스토리처럼 앞뒤로 넘기기. 처음보다 앞은 처음에 머물고, 마지막 다음은 -1(창 닫기).
export function stepIndex(index, delta, total) {
  const next = index + delta;
  if (next >= total) return -1;
  return Math.max(0, next);
}

// '2026-11-19' → '2026.11.19' (화면에 보이는 날짜 모양)
export function formatDate(date) {
  return date.replaceAll('-', '.');
}
