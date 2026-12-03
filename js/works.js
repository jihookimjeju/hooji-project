// 작업 · 활동 목록. litt.ly/hoojiproject 의 묶음(이렇게 놀아요 / 나와 주변사람들 이야기 / 만든 책들)과
// 인스타 하이라이트를 따랐다. 새 활동은 여기 한 줄만 더하면 화면에 나온다.
// 바깥으로 가는 건 url, 사이트 안 게시글 창으로 여는 건 post(posts.js 의 code).
// @serendipity_jj411 은 비공개로 바뀌므로 그 계정 주소는 쓰지 않는다.

export const KINDS = [
  { id: 'all', label: '전부' },
  { id: 'play', label: '놀이' },
  { id: 'story', label: '이야기' },
  { id: 'book', label: '책' },
];

export const WORKS = [
  { kind: 'play', emoji: '🦦', title: '듀더지', tag: '프로젝트 그룹', url: 'https://app.notion.com/p/serendipityalways/41d3ffbbd252801ba5d2d63063f7af74' },
  { kind: 'play', emoji: '❤️', title: '아 뭐하고 놀지?', tag: '데이트 추천 사이트', url: 'https://jihookimjeju.github.io/mwohago/' },
  { kind: 'play', emoji: '👖', title: '패션독서모임', tag: '모임 · 웹사이트', url: 'https://fashion-book-club.vercel.app/' },
  { kind: 'play', emoji: '🍞', title: '노릇노릇 토스트를 먹자!', tag: '모임', post: 'DcQeu-gGO6H' },
  { kind: 'play', emoji: '📒', title: '백일기장', tag: '100일 일기 모임', post: 'DdeKEQ5hiCH' },
  { kind: 'play', emoji: '🎀', title: '미미클럽', tag: '미루기를 미루기 클럽', post: 'Dac64peptm5' },
  { kind: 'play', emoji: '✨', title: '매력을 찾아드립니다', tag: '모임', post: 'DY6iHbtyEw7' },
  { kind: 'story', emoji: '✏️', title: '출발선에 발을 딛기 전', tag: '블로그', url: 'https://m.blog.naver.com/hoo-ji' },
  { kind: 'story', emoji: '🗨️', title: '어떤 사람들', tag: '인터뷰집', url: 'https://buttoned-eustoma-73a.notion.site/vol-1-127f7985c88980e0bfb1e0f1485821aa' },
  { kind: 'story', emoji: '📹', title: '후지로그', tag: '영상', url: 'https://www.instagram.com/hoolog_/' },
  { kind: 'story', emoji: '🎥', title: '내 이름은 한전순', tag: '할머니 기록 영상', url: 'https://youtu.be/oLGE2gYoqCA' },
  { kind: 'story', emoji: '👃', title: '콧물이 이야기', tag: '인스타툰', url: 'https://www.instagram.com/nose.tears/' },
  { kind: 'book', emoji: '📕', title: '콧물아 놀자', tag: '밀리의 서재', url: 'https://www.millie.co.kr/v4/book/2d89e76b29cd40b5' },
  { kind: 'book', emoji: '📗', title: '결국 네가 하고 싶은 대로 할 거잖아', tag: '밀리의 서재', url: 'https://www.millie.co.kr/v4/book/b1b01ac8460344cc' },
  { kind: 'book', emoji: '📘', title: '쓸데없는 책', tag: '밀리의 서재', url: 'https://www.millie.co.kr/v4/book/01dca9062c734139' },
];

// 탭 거르기. 모르는 탭 이름이 오면 전부 보여 준다(빈 화면보다 낫다).
export function filterWorks(works, kind) {
  if (!KINDS.some((k) => k.id === kind) || kind === 'all') return works;
  return works.filter((w) => w.kind === kind);
}

export function countByKind(works) {
  const counts = { all: works.length };
  for (const w of works) counts[w.kind] = (counts[w.kind] ?? 0) + 1;
  return counts;
}
