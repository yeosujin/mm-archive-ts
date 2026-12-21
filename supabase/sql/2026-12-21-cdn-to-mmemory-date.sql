-- cdn.mmemory.cloud → cdn.mmemory.date (도메인 이전. 같은 버킷, 키 경로 그대로)
--
-- 실행 전에 R2 버킷에 cdn.mmemory.date 커스텀 도메인이 연결돼 있어야 한다. 그래야 바꾼 주소가 열린다.
-- 실행과 같은 시점에 Vercel·GitHub Secrets의 VITE_R2_PUBLIC_URL을 https://cdn.mmemory.date 로 바꾼다.
-- jsonb 컬럼은 텍스트로 바꿔 치환한다(2026-10-27-r2-dev-to-cdn.sql과 같은 방식). 여러 번 실행해도 결과가 같다.
-- 롤백: 아래 두 주소를 서로 바꿔 다시 실행한다.

begin;

update videos set
  url = replace(url, 'https://cdn.mmemory.cloud', 'https://cdn.mmemory.date'),
  thumbnail_url = replace(thumbnail_url, 'https://cdn.mmemory.cloud', 'https://cdn.mmemory.date')
where url like '%cdn.mmemory.cloud%' or thumbnail_url like '%cdn.mmemory.cloud%';

-- original_url은 트랜스코딩 롤백에 쓰므로 함께 바꾼다
update moments set
  tweet_url = replace(tweet_url, 'https://cdn.mmemory.cloud', 'https://cdn.mmemory.date'),
  thumbnail_url = replace(thumbnail_url, 'https://cdn.mmemory.cloud', 'https://cdn.mmemory.date'),
  original_url = replace(original_url, 'https://cdn.mmemory.cloud', 'https://cdn.mmemory.date')
where tweet_url like '%cdn.mmemory.cloud%' or thumbnail_url like '%cdn.mmemory.cloud%' or original_url like '%cdn.mmemory.cloud%';

update photos set
  image_url = replace(image_url, 'https://cdn.mmemory.cloud', 'https://cdn.mmemory.date'),
  thumbnail_url = replace(thumbnail_url, 'https://cdn.mmemory.cloud', 'https://cdn.mmemory.date')
where image_url like '%cdn.mmemory.cloud%' or thumbnail_url like '%cdn.mmemory.cloud%';

update posts set
  media = replace(media::text, 'https://cdn.mmemory.cloud', 'https://cdn.mmemory.date')::jsonb
where media::text like '%cdn.mmemory.cloud%';

update episodes set
  messages = replace(messages::text, 'https://cdn.mmemory.cloud', 'https://cdn.mmemory.date')::jsonb
where messages::text like '%cdn.mmemory.cloud%';

update episodes set
  tweet_images = replace(tweet_images::text, 'https://cdn.mmemory.cloud', 'https://cdn.mmemory.date')::jsonb
where tweet_images::text like '%cdn.mmemory.cloud%';

-- 확인: 전부 0이어야 한다
select
  (select count(*) from videos   where url like '%cdn.mmemory.cloud%' or thumbnail_url like '%cdn.mmemory.cloud%') as videos_left,
  (select count(*) from moments  where tweet_url like '%cdn.mmemory.cloud%' or thumbnail_url like '%cdn.mmemory.cloud%' or original_url like '%cdn.mmemory.cloud%') as moments_left,
  (select count(*) from photos   where image_url like '%cdn.mmemory.cloud%' or thumbnail_url like '%cdn.mmemory.cloud%') as photos_left,
  (select count(*) from posts    where media::text like '%cdn.mmemory.cloud%') as posts_left,
  (select count(*) from episodes where messages::text like '%cdn.mmemory.cloud%' or tweet_images::text like '%cdn.mmemory.cloud%') as episodes_left;

commit;
