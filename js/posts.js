// 인스타 게시글 목록. 사진을 내려받지 않고 인스타 공식 임베드로 보여 주므로 게시글 주소(code)와 날짜만 적는다.
// 새 게시글은 주소의 /p/ 뒤 글자를 code 에 한 줄 더하면 된다.
export const POSTS = [
  { code: 'Df7UZEUmELT', date: '2026-11-19' },
  { code: 'DfR_bWeubik', date: '2026-11-03' },
  { code: 'DeEzdaemCM2', date: '2026-10-04' },
  { code: 'DdeKEQ5hiCH', date: '2026-09-19' },
  { code: 'DcQeu-gGO6H', date: '2026-08-20' },
  { code: 'DbkJBzLGALT', date: '2026-08-02' },
  { code: 'DbgVNNeAWg9', date: '2026-08-01' },
  { code: 'Dac64peptm5', date: '2026-07-06' },
  { code: 'DY6iHbtyEw7', date: '2026-05-29' },
  { code: 'DUinOxykhDy', date: '2026-02-09' },
  { code: 'DTC2Y7-ksU2', date: '2026-01-03' },
  { code: 'DHDq9swSQZ_', date: '2025-03-11' },
];

export const FIRST_SHOWN = 6;

export function postUrl(code) {
  return `https://www.instagram.com/p/${code}/`;
}

// 최신 글이 먼저. 원본 배열은 건드리지 않는다.
export function latestPosts(posts, count = posts.length) {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count);
}
