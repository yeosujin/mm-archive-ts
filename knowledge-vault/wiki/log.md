---
type: meta
title: "Log"
created: 2026-07-24
updated: 2026-12-16
tags: [meta, log]
---

# Log

append-only. **새 항목은 최상단.**

---

## 2026-12-21 — 주소 안내 화면 디자인 (2.3.5)

- 안내 화면(`MovedScreen`)을 하늘→보라 배경, 앱 아이콘, 주소 알약, 그라데이션 버튼으로 다시 꾸몄다. 다크 모드 대응.
- 아이콘은 임시 픽셀 하트다. 새 로고가 정해지면 `MovedScreen.tsx`의 `AppIcon` 한 곳만 바꾼다.

---

## 2026-12-21 — 새 주소를 1/1까지 안내 화면으로 (2.3.4)

- `mmemory.date`는 2027-01-01 0시(KST) 전에는 "1월 1일부터 이용할 수 있어요" 화면만 보여준다(옛 주소로 가는 버튼 포함). 그 시각이 지나면 자동으로 열린다.
- 운영자가 미리 써야 하면 `https://mmemory.date/?move=open`으로 한 번 들어온다(그 기기의 localStorage에 기억). `preview.mmemory.date`와 로컬은 막지 않는다.
- 화면만 가리는 안내라서 접근 제어가 아니다. 데이터·API는 그대로 열려 있다.

---

## 2026-12-21 — 하단 탭 슬라이드 (2.3.3)

- 선택 알약이 탭 사이를 미끄러지듯 이동하고(CSS `transform`), 선택 아이콘이 살짝 커졌다 돌아온다. 바를 누른 채 좌우로 밀면 알약이 손가락을 따라가고 손을 뗀 칸으로 이동한다.
- 하단 탭을 `Layout.tsx`에서 `BottomTabs.tsx`로 뺐다. 손가락 위치 → 칸 계산은 `lib/tabSlot.ts`(테스트 있음).
- 드래그는 8px 이상 움직여야 시작해서 그냥 누르기와 겹치지 않는다. `prefers-reduced-motion`이면 애니메이션을 끈다.
- 헤드리스 환경에서는 드래그를 재현하지 못했다. 실제 아이폰에서 감도 확인 필요.

---

## 2026-12-21 — 하단 탭을 떠 있는 바로 (2.3.2)

- 하단 탭을 글자만 있는 납작한 줄에서 아이콘 + 글자의 떠 있는 둥근 바(높이 46px, 70% 투명 + 흐림)로 바꿨다.
- 선택된 탭은 옅은 하늘·보라 배경에 진한 글자. 다크 모드는 어두운 바. 아이폰 하단 여백(`env(safe-area-inset-bottom)`)은 `--tabs-gap`이 처리한다.

---

## 2026-12-21 — CDN 주소를 cdn.mmemory.date로 (2.3.1)

- `supabase/sql/2026-12-21-cdn-to-mmemory-date.sql`이 videos·moments·photos·posts·episodes의 `cdn.mmemory.cloud` 주소를 바꾼다. 실행과 `VITE_R2_PUBLIC_URL` 변경은 같은 시점에 한다 → [[deploy]]
- 영상 종류 판정(`VideoEmbed`)은 `cdn.mmemory.`로 보므로 옛 주소·새 주소 모두 R2로 인식한다.

---

## 2026-12-16 — 도메인 이전 안내 화면 (2.3.0)

- `mmemory.cloud` → `mmemory.date`. 옛 주소는 2027-01-01 0시(KST) 전에는 홈에 예고, 그 뒤에는 전체 화면 안내 → [[deploy]]
- CDN(`cdn.mmemory.cloud`) 주소 교체는 아직 안 했다. → 아래 2026-12-21 항목

---

## 2026-12-16 — 하단 탭·홈 개편 (2.2.0)

- 상단 글자 탭을 하단 탭 5개로 바꿨다. 사진과 포스트는 `사진·글` 한 탭으로 묶고 그 안에서 상단 탭으로 나눈다.
- 홈의 그 해 오늘 카드를 크게 키우고, '새로 올라온 영상'을 여러 종류를 섞은 '새로 올라온 것'으로 바꿨다 → [[home-calendar]]
- `viewport-fit=cover`를 넣었다(하단 탭의 홈 인디케이터 여백). 실제 아이폰 확인 필요.

---

## 2026-12-14 — 어드민 영상 선택 목록 하이라이트 (2.1.6)

- 어드민 모먼트·에피소드의 '연결할 영상' 목록에서 여러 개가 선택된 것처럼 보이던 문제. 터치 기기는 마지막에 누른 항목의
  `:hover`가 풀리지 않아 선택 배경과 겹쳤다. hover는 `(hover: hover)`일 때만 쓰고, 선택 항목은 왼쪽 줄과 체크로 구분한다.
- 모먼트 추가의 사진 앱 영상 선택에서 '1개의 비디오가 선택됨' 확인 단계가 뜨는 것은 iOS 선택 화면의 동작이라
  웹 코드(`multiple` 없는 `accept="video/*"` 입력)로는 바꾸지 못한다.

---

## 2026-12-09 — 스토리 에피소드 터치·모먼트 영상 보기 (2.1.5)

- 에피소드 스토리의 채팅 영역(`.st-chat`)이 스크롤 컨테이너라 스테이지의 `touch-action: none`이 닿지 않아, 터치가
  브라우저 스크롤로 넘어가 `pointercancel`이 났다(좌우 스와이프·내려 닫기 끊김). `pointer-events: none`으로 제스처 층이 직접 받게 했다.
- 스토리 모먼트 프레임의 공유(저장) 버튼을 그 모먼트의 영상 상세(`?v=`)로 가는 버튼으로 바꿨다. 공유·다운로드가 실패하면
  영상 주소가 새 탭으로 열리던 동작이 사라진다. 상위 영상이 없는 독립 모먼트는 버튼을 두지 않는다.
- 닫기 버튼이 안 눌린다는 제보는 재현하지 못했다. 수정 뒤에도 남으면 기기·브라우저와 발생 시점을 확인한다.

---

## 2026-11-26 — 트윗당 미디어 20개 복구 (2.1.4)

2.1.3에서 4로 되돌렸던 것을 20으로 복구한다. **11-27 게시가 이상했던 원인은 상한이 아니라
모먼트의 `video_id`가 잘못 붙어 있던 것**이었고, 데이터를 고치고 나니 상한을 올려도 된다.

교훈: "다른 영상이 한 트윗에 섞였다"는 증상에 `MAX_MEDIA_PER_TWEET`을 건드리면 안 된다.
`groupKey`가 영상 id 기준이라 코드 경로로는 섞일 수 없고, 섞여 보이면 항상 데이터 쪽이다
→ [[daily-tweet-bot]]

---

## 2026-11-26 — 트윗당 미디어를 다시 4개로 (2.1.3)

2.1.2에서 20개로 올렸더니 2026-11-27 게시에서 **영상 18개가 한 트윗에 뭉쳐** 나갔다.
X API는 거절하지 않았지만(4xx 없음) 보기가 나빴다. 같은 영상 클립은 타래로 이어 보이는 쪽이
의도였으므로 `MAX_MEDIA_PER_TWEET`을 4로 되돌린다. 어드민 첨부 이미지 상한도 4장.

`postThread`의 4xx 분할 폴백은 남겨 둔다 — 지금은 걸리지 않지만 상한을 다시 올릴 때의 보호 장치다.

**그룹 분리와 혼동하지 말 것**: 다른 영상이 한 트윗에 섞이는 건 이 값과 무관하다.
`groupKey`가 `video_id` 기준이라 구조적으로 섞일 수 없고, 섞여 보이면 DB의 `video_id` 배정 문제다
→ [[daily-tweet-bot]]

---

## 2026-11-13 — 트윗당 미디어 20개 (2.1.2)

X가 2026-11-12에 게시물당 미디어 상한을 4개 → 20개로 올렸다. `MAX_MEDIA_PER_TWEET`을 20으로
올려 더 이상 4개씩 자르지 않는다. 어드민 첨부 이미지 상한도 20장.

docs.x.com은 아직 4개로 적혀 있어 API 지원이 문서로 확인되지 않은 상태라, `postThread`에
**4개 초과로 보냈다가 4xx가 오면 4개씩 쪼개 스레드로 재시도**하는 폴백을 넣었다.
업로드된 `media_id`를 재사용하므로 재업로드는 없다 → [[daily-tweet-bot]]

실패 알림 조건도 게시 수 비교에서 `failures.length > 0`으로 바꿨다 — 분할 재시도가 걸리면
실제 트윗 수가 계획보다 많아져 멀쩡한 실행에도 경고가 떴을 것이다.

---

## 2026-10-30 — 2.1.1

- 다크 모드에서 DM 말풍선 글자가 안 보이던 문제: `.dm-text` 글자색을 `var(--text-primary)`로
- 캘린더에서 연 모먼트 뷰어의 `영상 보기 ›` 제거 — 모먼트 탭과 같게. 검색에만 남김
- 홈 '그 해 오늘' 제목 옆 `캘린더 ›` 링크 제거 (캘린더는 상단 탭으로)

## 2026-10-30 — 검색·헤더·문의 개편 (2.1.0에 함께 묶음)

- 검색 결과를 홈·모먼트와 같은 모양으로: 홈 검색창, 종류 칩, 카드 그리드(종류 섞어 최신순 / AI는 유사도순), 그 자리 팝업 → [[search]]
- 캘린더 카드(`EntryCard`)를 `src/components/EntryCard.tsx`로 빼서 같이 쓴다
- 캘린더·검색에서 연 모먼트 뷰어에 `영상 보기 ›` (영상 상세로, 뒤로가면 모먼트)
- 검색창을 헤더 첫 줄로 (검색 화면에선 로고·아이콘 대신 `←` + 검색창). 헤더 돋보기와 페이지 검색창이 겹쳐 보이던 것 정리
- 검색 화면 탭 줄 숨김 + 빈 검색 '둘러보기' 바로가기 + 결과 끝 '○○ 탭에서 전체 보기'
- 검색창 열림·결과 카드 애니메이션
- AI 모드에 키워드 결과를 앞에 섞음 (키워드로는 나오는데 AI로는 안 나오던 것)
- 홈: 검색창 아래→위 등장 애니메이션 제거, 그 해 오늘 카드 영상 미리보기는 2번 재생 후 썸네일로
- 검색 기본값을 AI로 (`?mode=keyword`로 끔)
- 검색창 자동완성(제목), placeholder 고정 안내, 입력 글자 15px
- 문의(Ask) 개편: 대화형 답변 모음(질문 왼쪽·답변 오른쪽), 입력 상자 하나로, 상세에 공유·나도 질문하기. 문의 화면 헤더 왼쪽은 홈 아이콘 → [[ask]]
- 색 역할 정리: 헤더 아이콘·둘러보기 아이콘을 무채색으로 (색은 로고·선택 표시·AI에만) → [[mobile-first-ui]]
- 헤더 왼쪽에 문의(`/ask`) 아이콘 — 로고 줄 좌우 대칭, 어느 화면에서든 문의로
- AI 모드 색을 primary 쪽(파랑→연보라)으로, 상단 탭은 6칸 균등 + 선택 탭 아래 짧은 파랑→보라 막대. 하단 탭은 사용자 의견을 듣고 정하기로 보류(Safari 주소창과 두 줄로 쌓이는 문제)
- 헤더: 로고 가운데 + 돋보기(검색 입구 하나로, 홈 본문 검색창 없앰), 캘린더는 탭으로, 테마 버튼 없앰(기기 설정 따름). 돋보기는 키보드를 먼저 띄우고 검색 화면으로

## 2026-10-30 — develop preview 배포

- `vercel.json`의 develop 배포 끄기 제거. develop 푸시 → `preview.mmemory.cloud` → [[deploy]]

## 2026-10-30 — 캘린더 표지 달력 (2.1.0)

- 점 달력 → 표지 달력: 칸이 그날 표지, 고른 날 카드 레일, 그 날짜 스토리, 연·월 선택(연도 칩 + 12개월)·스와이프 달 이동. 종류별 점 색(`--color-*`)과 드롭다운 연월 선택 제거 → [[home-calendar]]
- 고침: 영상에 딸린 모먼트 링크(`/moments` → `/videos/:video_id?m=`), 오늘 표시가 UTC 기준이던 것(→ 로컬)

## 2026-10-28 — 2.0.0 문서 정리 (v2 UI 3~5단계 반영)

- 홈: 콘텐츠별 그 해 오늘 카드, 스토리 뷰어(`?s=`), 입장 로고, 자동 열기 규칙(진짜 그 해 오늘인 날만, 대체 날은 `?date=`로도 안 엶), 새로 올라온 영상, AI 검색 기본 → [[home-calendar]] · [[on-this-day]]
- 모먼트 탭: 필터 한 줄, 분류 `Weverse / YouTube / 외부 출연`(제목 패턴 분류 폐기), 히어로·월별 레일, `?v=` 상세 모달, `?m=` 뷰어 → [[videos-moments]]
- 제거: 도서관(articles), 홈 메인 걸기(featured), `PostEmbed`. DB 테이블·edge function은 남김 → [[articles]](superseded) · [[settings]] · [[data-model]] · [[database-layer]] · [[routing]]
- PC 폭: 모든 탭이 헤더와 같은 1200px, 포스트·사진 격자 열 수 자동 → [[mobile-first-ui]]

---

## 2026-10-28 — 입장 로고 화면 + 스토리 팝업 등장

세션에서 처음 홈(`/`)으로 들어오면 테마 배경 위에 "mmemory" 로고 애니메이션(`EntrySplash`, `lib/entrySplash.ts`)을 띄운다. 최소 0.9초, 홈이 자동 열기를 정하면 내리고, 늦어도 2.5초면 내린다.
자동으로 여는 스토리는 로고가 사라질 때 팝업처럼 커지며 나타난다(`StoryViewer enter="pop"`). 칸을 눌러 열면 그대로 아래에서 올라온다. 검은 로딩 화면(스피너 + ✕)은 없앴다.

---

## 2026-10-28 — 그 해 오늘 스토리 빠르게 열기

목록 데이터를 기기에 남겨(stale-while-revalidate) 다음 방문엔 스토리를 바로 연다. `getMoments`는 1000행 장들을 동시에 받는다.
그날 첫 방문에 데이터가 없으면 검은 로딩 화면(스피너 + ✕)을 띄우고 스토리로 이어받는다 → [[directory-structure]]

---

## 2026-10-28 — 전역 네비 통일 + 캘린더 사진 (3단계, 2.0.0 대기)

데스크톱 네비·모바일 ☰ 메뉴 2벌을 헤더 + 상단 글자 탭 한 벌로 합쳤다. 홈의 메뉴 칩 줄 삭제. 도서관은 탭에서 빠지고 라우트만 남았다.
캘린더에 사진 추가(같은 날·같은 제목 묶음, 파란 점). 배포하지 않음 — `yeosujin/v2-ui` 브랜치, 3~5단계는 2.0.0에서 함께 나간다 → [[_index|domains]] · [[settings]] · [[home-calendar]]

---

## 2026-10-28 — 영상 표지 (1.22.0)

`getVideoCover`로 표지 우선순위를 정했다(직접 지정 → 유튜브 → 첫 모먼트). 위버스 공식 썸네일은 어드민 `/admin/covers` 북마클릿으로 채운다.
`/api/r2`에 허용 호스트 전용 `import` 액션 추가, 어드민 로그인은 `localStorage`로 유지 → [[videos-moments]] · [[r2-media-pipeline]]

---

## 2026-10-27 — 영상 트랜스코딩 + r2.dev 주소 정리 (1.21.3)

모먼트·포스트 영상을 H.264 mp4로 변환해 `videos/t/`에 두고 `original_url`에 원래 주소를 남긴다.
r2.dev 주소는 cdn 도메인으로 치환했다(캐시를 타도록). 매시간 Actions가 새 업로드를 처리한다
→ [[r2-media-pipeline]] · [[cloudflare-r2]]

---

## 2026-10-27 — R2 자격증명·어드민 비밀번호를 서버로 이동 (1.21.2)

`VITE_R2_SECRET_ACCESS_KEY`와 `VITE_ADMIN_PASSWORD`가 클라이언트 번들에 들어가 있었다.
새 Vercel Function `api/r2.ts`가 비밀번호 검증(`verify`)·presigned PUT 발급(`presign`)·삭제(`delete`)를 맡는다.
`src/lib/r2Upload.ts`는 S3 클라이언트 대신 이 API를 부르고, `AdminAuth.tsx`는 서버로 비밀번호를 확인한다.
Vercel에 `R2_*`·`ADMIN_PASSWORD`를 넣고 기존 R2 키는 회전해야 한다 → [[env-vars]] · [[cloudflare-r2]] · [[r2-media-pipeline]]

---

## 2026-09-18 — 에피소드에 X 봇 전용 이미지

`episodes.tweet_images`(jsonb, R2 URL 배열) 추가. 어드민에서만 첨부하고 공개 페이지에는
렌더링하지 않는다. [[daily-tweet-bot]]이 "그 해 오늘"에 걸린 에피소드에서 이 배열만 읽어
에피소드 1개 = 트윗 1개로 올린다.

- 마이그레이션 `supabase/sql/2026-09-18-add-episode-tweet-images.sql`
- 새 컴포넌트 `src/components/AdminTweetImages.tsx` (DM/댓글/LP 3종 폼이 공유)
- `normalizeEpisodes` 추가 — 트윗 미디어 순서는 **첨부 → 본문(DM) 이미지**, 중복 URL은 한 번만.
  첨부가 비어 있으면 게시하지 않는다(과거 DM 본문 이미지의 무단 자동 게시 방지)

**문서 정리** — [[daily-tweet-bot]]의 캡션 규칙(날짜만 남음), `groupKey`(제목→id),
스케줄(Cloudflare Worker 주 경로 + schedule 5개 예비)이 코드와 어긋나 있어 함께 고쳤다.

---

## 2026-07-24 — vault 최초 구축

**입력** — `.raw/sources/project-docs-2026-07-24.md` (691줄, md5 `81994bb9...`). `CLAUDE.md` + `docs/{DOMAIN,STRUCTURE,STACK,API,AUTOMATION}.md`를 코드 대조로 다시 쓴 스냅샷.

**생성** — 54페이지 (dead link 0)

| 폴더 | 수 | 비고 |
|---|---|---|
| domains | 9 + index | |
| architecture | 5 + index | |
| patterns | 5 + index | |
| convention | 3 + index | |
| decisions | 5 + index | 4개는 사후 복원 |
| tooling | 6 + index | |
| concepts | 2 + index | |
| entities | 6 + index | |
| meta/root | conventions, index, overview, hot, log | |

**결정 사항**

- one-fe의 `knowledge-vault`를 참고하되 retrieve 파이프라인·hooks·path-scoped rules는 **의도적으로 제외**했다. 이유와 목록은 [[conventions|meta/conventions]]의 "이 vault에서 안 하는 것"에 있다
- `docs/`의 5개 문서를 vault로 흡수하고 `docs/superpowers/`만 남긴다
- 중앙 `~/wiki`에서 mm-archive 페이지를 제거한다. one-fe와 같은 취급 — 큰 프로젝트는 저장소 안에 vault를 둔다

**코드 대조 중 확인한 사실**

- service-role 키 사용처는 4곳뿐이고, **어드민 화면도 anon 키로 직접 쓴다.** 어드민 비밀번호는 UI 게이트일 뿐이라 RLS가 유일한 방어선 → [[supabase-key-boundary]]
- `rag-answer` / `askArchive`는 완성돼 있으나 UI에서 호출되지 않는다
- `articles_visible`는 5개 화면에서 각각 읽어 개별적으로 가린다 → [[settings]]
- `supabase/migrations/`가 없고 `supabase/sql/`에 날짜 파일 2개만 있다 → [[no-migration-tool]]
