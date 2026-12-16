import { describe, expect, it } from 'vitest';
import { domainMoveState, newAddressUrl } from './domainMove';

const loc = (hostname: string, pathname = '/', search = '', hash = '') => ({ hostname, pathname, search, hash });
const before = Date.parse('2026-12-31T23:59:59+09:00');
const after = Date.parse('2027-01-01T00:00:00+09:00');

describe('domainMoveState', () => {
  it('옛 주소는 1월 1일 0시(KST) 전에는 예고, 그때부터 안내 화면', () => {
    expect(domainMoveState(loc('mmemory.cloud'), before)).toBe('notice');
    expect(domainMoveState(loc('mmemory.cloud'), after)).toBe('moved');
    expect(domainMoveState(loc('www.mmemory.cloud'), after)).toBe('moved');
  });

  it('새 주소와 로컬에서는 아무것도 띄우지 않는다', () => {
    expect(domainMoveState(loc('mmemory.date'), after)).toBe('none');
    expect(domainMoveState(loc('localhost'), before)).toBe('none');
  });

  it('?move=로 미리 본다', () => {
    expect(domainMoveState(loc('localhost', '/', '?move=moved'), before)).toBe('moved');
  });
});

describe('newAddressUrl', () => {
  it('경로와 쿼리를 그대로 옮기고 move만 뺀다', () => {
    expect(newAddressUrl(loc('mmemory.cloud', '/videos', '?v=abc&move=moved')))
      .toBe('https://mmemory.date/videos?v=abc');
  });
});
