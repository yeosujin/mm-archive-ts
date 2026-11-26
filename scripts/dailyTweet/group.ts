import type { MediaItem } from './normalize';
import { withHashtags } from './text';

export type PlannedTweet = {
  text: string;
  mediaUrls: string[]; // 이미지/영상 혼합 가능, 트윗당 MAX_MEDIA_PER_TWEET개까지
  groupKey: string;    // 같은 그룹끼리만 쓰레드로 이어짐(다른 그룹은 독립 트윗)
};

/**
 * 한 트윗에 실을 수 있는 미디어 개수.
 *
 * X가 2026-11-12에 게시물당 상한을 4개 → 20개로 올려서 20으로 뒀었는데,
 * 2026-11-27 게시에서 영상 18개가 한 트윗에 뭉쳐 나가 읽기 어려웠다.
 * 같은 영상의 클립은 **타래로 이어 보이는 쪽**이 의도였으므로 4개로 되돌린다.
 * (그룹 분리는 groupKey가 하는 일이고, 이 값은 한 그룹을 몇 개씩 끊을지만 정한다)
 */
export const MAX_MEDIA_PER_TWEET = 4;

// MediaItem[] -> 게시할 트윗 목록.
// 규칙: 같은 groupKey끼리 묶어 종류(이미지/영상) 상관없이 한 트윗에 maxMedia개까지.
//       그룹은 오래된 날짜부터.
export function planTweets(
  items: MediaItem[],
  maxMedia: number = MAX_MEDIA_PER_TWEET,
): PlannedTweet[] {
  const groups = new Map<string, MediaItem[]>();
  for (const it of items) {
    const arr = groups.get(it.groupKey);
    if (arr) arr.push(it);
    else groups.set(it.groupKey, [it]);
  }

  const ordered = [...groups.values()].sort((a, b) => a[0].date.localeCompare(b[0].date));

  const tweets: PlannedTweet[] = [];
  for (const group of ordered) {
    const text = withHashtags(group[0].text);
    const groupKey = group[0].groupKey;
    for (let i = 0; i < group.length; i += maxMedia) {
      tweets.push({ text, mediaUrls: group.slice(i, i + maxMedia).map(x => x.url), groupKey });
    }
  }
  return tweets;
}
