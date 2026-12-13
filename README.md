# blog

Seungpyo Lee의 개인 블로그. [Astro](https://astro.build)로 만들고 Cloudflare Workers로 배포한다(https://seungpyo.dev).

## 글 쓰기

`src/content/blog/`에 마크다운 파일(`.md` 또는 `.mdx`)을 추가한다. 파일 이름이 URL이 된다(`hello.md` → `/blog/hello/`).

```markdown
---
title: '글 제목'
description: '한 줄 요약'
pubDate: '2026-12-13'
---

본문
```

## 명령어

| 명령 | 하는 일 |
|---|---|
| `npm install` | 의존성 설치 |
| `npm run dev` | 로컬 미리보기 (http://localhost:4321) |
| `npm run build` | `dist/`에 배포용 사이트 생성 |
| `npm run preview` | 빌드 결과 미리보기 |
