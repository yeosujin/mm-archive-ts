import { buildCalendarDays } from './calendarDays';
import type { CalendarData, CalendarEntry } from './calendarDays';

export type LatestEntry = Extract<CalendarEntry, { kind: 'video' | 'photo' | 'post' | 'episode' }>;

function createdAt(e: LatestEntry): string {
  switch (e.kind) {
    case 'video': return e.video.created_at ?? '';
    case 'post': return e.post.created_at ?? '';
    case 'episode': return e.episode.created_at ?? '';
    // 사진 묶음은 가장 늦게 올린 장 기준
    case 'photo': return e.photos.reduce((max, p) => ((p.created_at ?? '') > max ? p.created_at! : max), '');
  }
}

/** 홈 '새로 올라온 것': 영상·사진 묶음·포스트·에피소드를 섞어 등록 최신순. 모먼트는 영상에 딸려 있어 뺀다 */
export function latestItems(data: CalendarData, n = 10): LatestEntry[] {
  return [...buildCalendarDays(data).values()]
    .flat()
    .filter((e): e is LatestEntry => e.kind !== 'moment')
    .sort((a, b) => createdAt(b).localeCompare(createdAt(a)))
    .slice(0, n);
}
