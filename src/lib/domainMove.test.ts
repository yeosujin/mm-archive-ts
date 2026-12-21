import { describe, expect, it } from 'vitest';
import { domainMoveState, earlyAccessGranted, isMoveDay, newAddressUrl, oldAddressUrl, timeLeft, usesLegacyNav } from './domainMove';

const loc = (hostname: string, pathname = '/', search = '', hash = '') => ({ hostname, pathname, search, hash });
const before = Date.parse('2026-12-31T23:59:59+09:00');
const after = Date.parse('2027-01-01T00:00:00+09:00');

describe('domainMoveState', () => {
  it('옛 주소는 1월 1일 0시(KST) 전에는 예고, 그때부터 안내 화면', () => {
    expect(domainMoveState(loc('mmemory.cloud'), before)).toBe('notice');
    expect(domainMoveState(loc('mmemory.cloud'), after)).toBe('moved');
    expect(domainMoveState(loc('www.mmemory.cloud'), after)).toBe('moved');
  });

  it('새 주소는 1월 1일 전에는 막고, 그때부터 연다', () => {
    expect(domainMoveState(loc('mmemory.date'), before)).toBe('early');
    expect(domainMoveState(loc('mmemory.date'), after)).toBe('none');
  });

  it('새 주소도 운영자 허용(earlyAccess)이면 전에도 연다', () => {
    expect(domainMoveState(loc('mmemory.date'), before, true)).toBe('none');
  });

  it('미리보기·로컬·프리뷰 주소는 막지 않는다', () => {
    expect(domainMoveState(loc('localhost'), before)).toBe('none');
    expect(domainMoveState(loc('preview.mmemory.date'), before)).toBe('none');
  });

  it('?move=로 미리 본다', () => {
    expect(domainMoveState(loc('localhost', '/', '?move=moved'), before)).toBe('moved');
  });
});

describe('earlyAccessGranted', () => {
  const mem = () => {
    const m = new Map<string, string>();
    return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
  };

  it('?move=open으로 들어오면 열고 기억한다', () => {
    const s = mem();
    expect(earlyAccessGranted('', s)).toBe(false);
    expect(earlyAccessGranted('?move=open', s)).toBe(true);
    expect(earlyAccessGranted('', s)).toBe(true);
  });

  it('저장소가 막혀 있으면 열지 않는다', () => {
    expect(earlyAccessGranted('', null)).toBe(false);
  });
});

describe('usesLegacyNav', () => {
  it('옛 주소만 예전 상단 메뉴', () => {
    expect(usesLegacyNav(loc('mmemory.cloud'))).toBe(true);
    expect(usesLegacyNav(loc('www.mmemory.cloud'))).toBe(true);
    expect(usesLegacyNav(loc('mmemory.date'))).toBe(false);
    expect(usesLegacyNav(loc('localhost'))).toBe(false);
  });

  it('?nav=top으로 미리 본다', () => {
    expect(usesLegacyNav(loc('localhost', '/', '?nav=top'))).toBe(true);
  });
});

describe('timeLeft', () => {
  it('이전일까지 일·시·분·초', () => {
    expect(timeLeft(Date.parse('2026-12-21T21:46:15+09:00'))).toEqual({ days: 10, hours: 2, minutes: 13, seconds: 45 });
  });

  it('지났으면 0', () => {
    expect(timeLeft(after)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
});

describe('oldAddressUrl', () => {
  it('경로와 쿼리를 옛 주소로 옮긴다', () => {
    expect(oldAddressUrl(loc('mmemory.date', '/videos', '?v=abc&move=early'))).toBe('https://mmemory.cloud/videos?v=abc');
  });
});

describe('newAddressUrl', () => {
  it('경로와 쿼리를 그대로 옮기고 move만 뺀다', () => {
    expect(newAddressUrl(loc('mmemory.cloud', '/videos', '?v=abc&move=moved')))
      .toBe('https://mmemory.date/videos?v=abc');
  });
});

describe('isMoveDay', () => {
  it('한국시간 1/1 0시 정각부터 true', () => {
    expect(isMoveDay(Date.parse('2026-12-31T23:59:59+09:00'))).toBe(false);
    expect(isMoveDay(Date.parse('2027-01-01T00:00:00+09:00'))).toBe(true);
  });
});
