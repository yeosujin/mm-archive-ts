import { describe, it, expect } from 'vitest';
import { latestItems } from './latestItems';

const photo = (id: string, title: string, created_at: string) =>
  ({ id, title, date: '2025-01-01', tags: [], image_url: `https://cdn/${id}.jpg`, created_at });

describe('latestItems', () => {
  const data = {
    videos: [{ id: 'v', title: 'v', url: 'https://youtu.be/abcdefghijk', date: '2025-01-01', created_at: '2025-03-01T00:00:00Z' }],
    moments: [{ id: 'm', title: 'm', tweet_url: 'https://cdn/m.mp4', date: '2025-02-02', video_id: 'v', created_at: '2025-09-01T00:00:00Z' }],
    posts: [{ id: 'p', title: 'p', url: '', platform: 'weverse' as const, date: '2024-01-01', created_at: '2025-05-01T00:00:00Z' }],
    photos: [photo('a', 't-1', '2025-01-01T00:00:00Z'), photo('b', 't-2', '2025-04-01T00:00:00Z')],
    episodes: [{ id: 'e', date: '2023-01-01', episode_type: 'dm' as const, created_at: '2025-02-01T00:00:00Z' }],
    memberSettings: null,
  };

  it('콘텐츠 날짜가 아니라 등록일 순으로 섞고, 사진은 묶음 하나, 모먼트는 뺀다', () => {
    expect(latestItems(data).map(e => `${e.kind}:${e.id}`)).toEqual(['post:p', 'photo:a', 'video:v', 'episode:e']);
  });

  it('n개까지만', () => {
    expect(latestItems(data, 2)).toHaveLength(2);
  });
});
