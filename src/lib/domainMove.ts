/**
 * 도메인 이전 안내 (mmemory.cloud → mmemory.date).
 * 배포는 하나이고 접속한 주소와 시각으로 화면을 고른다. 옛 도메인이 만료되면 통째로 지운다.
 *
 * notice: 옛 주소 · 이전 전 → 홈에 예고 띠
 * moved:  옛 주소 · 이전 후 → 전체 화면 안내
 * early:  새 주소 · 이전 전 → "1월 1일부터 이용할 수 있어요" 안내 (사이트를 막는다)
 *
 * `?move=notice|moved|early`로 아무 주소에서나 미리 볼 수 있다.
 * 새 주소를 미리 써 봐야 할 때(운영자)는 `?move=open`으로 한 번 들어오면 그 기기에서 계속 열린다.
 * 화면만 가리는 안내라서 접근 제어는 아니다 — 데이터·API는 그대로 열려 있다.
 */
export const NEW_HOST = 'mmemory.date';
export const OLD_HOST = 'mmemory.cloud';
const OLD_HOSTS = [OLD_HOST, `www.${OLD_HOST}`];
const MOVE_AT = Date.parse('2027-01-01T00:00:00+09:00');

export type DomainMoveState = 'none' | 'notice' | 'moved' | 'early';

type Loc = Pick<Location, 'hostname' | 'pathname' | 'search' | 'hash'>;

export function domainMoveState(loc: Loc, now: number, earlyAccess = false): DomainMoveState {
  const preview = new URLSearchParams(loc.search).get('move');
  if (preview === 'notice' || preview === 'moved' || preview === 'early') return preview;
  if (loc.hostname === NEW_HOST) return now < MOVE_AT && !earlyAccess ? 'early' : 'none';
  if (!OLD_HOSTS.includes(loc.hostname)) return 'none';
  return now < MOVE_AT ? 'notice' : 'moved';
}

const EARLY_KEY = 'mmemory.earlyAccess';

/** 이 기기가 이전일 전에 새 주소를 쓸 수 있는가. `?move=open`으로 들어오면 기억한다 */
export function earlyAccessGranted(search: string, storage: Pick<Storage, 'getItem' | 'setItem'> | null): boolean {
  try {
    if (new URLSearchParams(search).get('move') === 'open') {
      storage?.setItem(EARLY_KEY, '1');
      return true;
    }
    return storage?.getItem(EARLY_KEY) === '1';
  } catch {
    return false; // 저장소가 막혀 있으면 열지 않는다
  }
}

/**
 * 옛 주소(mmemory.cloud)는 예전처럼 상단 글자 메뉴를 쓴다. 새 주소만 하단 바.
 * `?nav=top`으로 아무 주소에서나 미리 볼 수 있다. 옛 도메인이 만료되면 지운다.
 */
export function usesLegacyNav(loc: Pick<Location, 'hostname' | 'search'>): boolean {
  return OLD_HOSTS.includes(loc.hostname) || new URLSearchParams(loc.search).get('nav') === 'top';
}

/** 이전일까지 남은 시간 (이미 지났으면 전부 0) */
export function timeLeft(now: number): { days: number; hours: number; minutes: number; seconds: number } {
  const total = Math.max(0, Math.floor((MOVE_AT - now) / 1000));
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

/** 이전일(한국시간 1/1 0시)이 지났는가 */
export function isMoveDay(now: number): boolean {
  return now >= MOVE_AT;
}

/** 지금 보던 화면의 옛 주소 (이전일 전에 새 주소로 잘못 들어온 사람을 돌려보낸다) */
export function oldAddressUrl(loc: Loc): string {
  const url = new URL(loc.pathname + loc.search + loc.hash, `https://${OLD_HOST}`);
  url.searchParams.delete('move');
  return url.href;
}

/** 지금 보던 화면의 새 주소 */
export function newAddressUrl(loc: Loc): string {
  const url = new URL(loc.pathname + loc.search + loc.hash, `https://${NEW_HOST}`);
  url.searchParams.delete('move');
  return url.href;
}
