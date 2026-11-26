import type { MediaItem } from './normalize';
import { withHashtags } from './text';

export type PlannedTweet = {
  text: string;
  mediaUrls: string[]; // 이미지/영상 혼합 가능, 트윗당 MAX_MEDIA_PER_TWEET개까지
  groupKey: string;    // 같은 그룹끼리만 쓰레드로 이어짐(다른 그룹은 독립 트윗)
};

/**
 * 한 트윗에 실을 수 있는 미디어 개수. X가 2026-11-12에 게시물당 상한을 4개 → 20개로 올렸다.
 *
 * 2026-11-27 게시가 이상해 보여 잠깐 4로 되돌렸었는데(2.1.3), 원인은 이 값이 아니라
 * 모먼트의 `video_id`가 잘못 붙어 있던 것이었다. 데이터를 고친 뒤 다시 20으로 둔다.
 *
 * 그룹을 나누는 건 `groupKey`가 하는 일이고, 이 값은 **한 그룹을 몇 개씩 끊을지만** 정한다.
 * 20개를 넘는 그룹은 끊겨도 같은 groupKey라 postThread가 타래로 이어 붙인다.
 */
export const MAX_MEDIA_PER_TWEET = 20;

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
