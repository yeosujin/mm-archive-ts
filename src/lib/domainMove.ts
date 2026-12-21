/**
 * 도메인 이전 안내 (mmemory.cloud → mmemory.date).
 * 배포는 하나이고 접속한 주소와 시각으로 화면을 고른다. 옛 도메인이 만료되면 통째로 지운다.
 *
 * notice: 옛 주소 · 이전 전 → 홈에 예고 띠
 * moved:  옛 주소 · 이전 후 → 전체 화면 안내
 *
 * `?move=notice|moved`로 아무 주소에서나 미리 볼 수 있다.
 */
export const NEW_HOST = 'mmemory.date';
const OLD_HOSTS = ['mmemory.cloud', 'www.mmemory.cloud'];
const MOVE_AT = Date.parse('2027-01-01T00:00:00+09:00');

export type DomainMoveState = 'none' | 'notice' | 'moved';

type Loc = Pick<Location, 'hostname' | 'pathname' | 'search' | 'hash'>;

export function domainMoveState(loc: Loc, now: number): DomainMoveState {
  const preview = new URLSearchParams(loc.search).get('move');
  if (preview === 'notice' || preview === 'moved') return preview;
  if (!OLD_HOSTS.includes(loc.hostname)) return 'none';
  return now < MOVE_AT ? 'notice' : 'moved';
}

/** 지금 보던 화면의 새 주소 */
export function newAddressUrl(loc: Loc): string {
  const url = new URL(loc.pathname + loc.search + loc.hash, `https://${NEW_HOST}`);
  url.searchParams.delete('move');
  return url.href;
}
