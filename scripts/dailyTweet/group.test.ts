import { describe, it, expect } from 'vitest';
import { planTweets, MAX_MEDIA_PER_TWEET } from './group';
import type { MediaItem } from './normalize';

function img(url: string, key: string, date: string, text: string): MediaItem {
  return { contentType: 'photo', mediaType: 'image', url, date, groupKey: key, text };
}
function vid(url: string, key: string, date: string, text: string): MediaItem {
  return { contentType: 'moment', mediaType: 'video', url, date, groupKey: key, text };
}

describe('planTweets', () => {
  it('같은 그룹은 상한(4개)씩 끊어 타래로 나간다', () => {
    const items: MediaItem[] = ['a', 'b', 'c', 'd', 'e'].map(u =>
      img(u, 'g1', '2022-07-14', '220714 생일'));
    const tweets = planTweets(items);
    expect(tweets).toHaveLength(2);
    expect(tweets[0].mediaUrls).toEqual(['a', 'b', 'c', 'd']);
    expect(tweets[1].mediaUrls).toEqual(['e']);
    expect(tweets[0].text).toBe('220714 생일\n\n#그해오늘');
    // 나뉘어도 같은 그룹이라 postThread가 타래로 이어 붙인다
    expect(tweets[0].groupKey).toBe(tweets[1].groupKey);
  });

  it('클립이 많아도 상한 단위로만 끊는다 (18개 → 4+4+4+4+2)', () => {
    const urls = Array.from({ length: 18 }, (_, i) => `u${i}`);
    const items: MediaItem[] = urls.map(u => vid(u, 'g1', '2025-11-27', '251127'));
    const tweets = planTweets(items);
    expect(tweets.map(t => t.mediaUrls.length)).toEqual([4, 4, 4, 4, 2]);
    expect(tweets.every(t => t.groupKey === 'g1')).toBe(true);
    expect(MAX_MEDIA_PER_TWEET).toBe(4);
  });

  it('maxMedia를 넘기면 그 값으로 나눈다', () => {
    const items: MediaItem[] = ['a', 'b', 'c'].map(u => img(u, 'g1', '2022-07-14', '220714 생일'));
    const tweets = planTweets(items, 2);
    expect(tweets.map(t => t.mediaUrls)).toEqual([['a', 'b'], ['c']]);
  });

  it('영상 4개도 한 트윗에 들어간다', () => {
    const items: MediaItem[] = ['v1', 'v2', 'v3', 'v4'].map(u =>
      vid(u, 'g1', '2024-07-15', '240715 유튜브'));
    const tweets = planTweets(items);
    expect(tweets).toHaveLength(1);
    expect(tweets[0].mediaUrls).toEqual(['v1', 'v2', 'v3', 'v4']);
    expect(tweets[0].text).toBe('240715 유튜브\n\n#그해오늘');
  });

  it('이미지+영상 혼합도 한 그룹이면 함께 묶는다', () => {
    const items: MediaItem[] = [
      img('i1', 'g1', '2025-10-10', '251010 생일'),
      vid('v1', 'g1', '2025-10-10', '251010 생일'),
      img('i2', 'g1', '2025-10-10', '251010 생일'),
    ];
    const tweets = planTweets(items);
    expect(tweets).toHaveLength(1);
    expect(tweets[0].mediaUrls).toEqual(['i1', 'v1', 'i2']);
  });

  it('오래된 날짜 그룹이 먼저 온다', () => {
    const items: MediaItem[] = [
      img('new', 'g2022', '2022-07-14', '220714 A'),
      img('old', 'g2020', '2020-07-14', '200714 B'),
    ];
    const tweets = planTweets(items);
    expect(tweets[0].text).toBe('200714 B\n\n#그해오늘');
    expect(tweets[1].text).toBe('220714 A\n\n#그해오늘');
  });

  it('각 트윗에 groupKey가 실려 그룹 구분이 유지된다', () => {
    const items: MediaItem[] = [
      img('a', 'g2020', '2020-07-14', '200714 A'),
      img('b', 'g2022', '2022-07-14', '220714 B'),
    ];
    const tweets = planTweets(items);
    expect(tweets[0].groupKey).toBe('g2020');
    expect(tweets[1].groupKey).toBe('g2022');
  });
});
