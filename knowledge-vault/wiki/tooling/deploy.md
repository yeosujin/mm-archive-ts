---
type: tooling
status: stable
enforcement: must
tags: [tooling, deploy]
created: 2026-07-24
updated: 2026-12-16
---

# 배포

**`main` 브랜치 푸시 = [[vercel]] 자동 배포.** blast radius가 크다. 작업은 `develop`에서 하고 배포할 때만 머지한다 → [[git-and-version]]

`develop` 푸시는 Vercel preview 배포가 되고 `preview.mmemory.cloud`가 이를 따라간다(대시보드 Domains에서 develop에 연결). 머지 전 확인은 여기서 한다.

## 절차

```bash
git push origin develop
git checkout main
git pull origin main --ff-only
git merge develop --no-ff -m "Merge develop into main"
git push origin main      # ← 여기서 배포 트리거
git checkout develop
```

`.claude/commands/deploy.md`에 슬래시 커맨드로 정의돼 있다("배포해줘" 트리거). 커맨드는 사전 확인 → 커밋(필요 시 버전 bump) → 위 시퀀스 → 결과 보고 순서로 돈다.

## deploy-guard

`.claude/skills/deploy-guard/` — main 푸시 직전 검증 스킬.

| 구분 | 항목 |
|---|---|
| 블로커 | 빌드(`npm run build`), 린트(`npm run lint`), 시크릿 노출 |
| 확인 요청 | 버전 갱신, 문서 동기화, 콘솔 로그 잔존, 모바일 확인 |

feature/develop 브랜치 푸시에는 개입하지 않는다.

## 주의

- 머지·푸시 중 충돌이 나면 임의로 해결하지 말고 멈춘다
- 배포 후 확인은 서비스워커 때문에 새로고침 두 번 → [[pwa-setup]]

## 도메인 이전 (2026-12)

`mmemory.cloud`가 만료돼 `mmemory.date`로 옮긴다. 배포는 하나이고 `src/lib/domainMove.ts`가 접속 주소와 시각으로 화면을 고른다.

- Vercel에는 새 도메인을 **추가만** 한다. 옛 도메인에 redirect를 걸면 안내 화면이 안 보인다
- `?move=notice|moved|early`로 미리 본다. 새 주소는 이전일(2027-01-01 0시 KST) 전까지 안내 화면만 보이고, 운영자는 `?move=open`으로 한 번 들어오면 그 기기에서 열린다
- R2 주소: `cdn.mmemory.date`를 R2 버킷에 추가 → 이 코드 배포 → SQL 실행 + `VITE_R2_PUBLIC_URL`(Vercel·GitHub Secrets) 변경. 기존 `cdn.mmemory.cloud`는 만료 때까지 둔다
- 옛 도메인이 만료되면 `domainMove.ts`, `MovedScreen.tsx`, `domain-move.css`와 호출부를 지운다

## 관련
- [[git-and-version]] · [[vercel]] · [[pwa-setup]] · [[stack]]
