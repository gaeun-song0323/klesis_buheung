# KLESIS × BUHEUNG 2008 — 공식 티저 홈페이지

클레시스 × 부흥 2008 (마장동 부흥부산물 리뉴얼 브랜드)의 2027년 6월 오픈을 알리는 원페이지 티저 사이트입니다.

- **배포 주소**: https://gaeun-song0323.github.io/klesis_buheung/
- **저장소**: https://github.com/gaeun-song0323/klesis_buheung
- 구성: Hero → Brand Story(3가지 약속 · 연혁) → Location & Contact(주소 · 네이버 플레이스 · 공식 채널) → Footer

## 파일 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 페이지 본문과 메타태그(OG, Twitter, JSON-LD) |
| `styles.css` | 다크 럭셔리 스타일 (딥 블랙 #050505 / 골드 #D4AF37·#E5C158) |
| `app.js` | 채널 링크 설정, 등장 애니메이션, 헤더 스크롤 상태 |
| `assets/logo.png` · `logo.webp` · `logo-600.*` | 로고 원본에서 검은 배경을 투명하게 처리한 메인 비주얼 |
| `assets/og-image.jpg` | 카카오톡·SNS 공유 썸네일 (1200×630) |
| `assets/favicon.ico` · `favicon-32/64.png` · `apple-touch-icon.png` · `icon-512.png` | 파비콘·앱 아이콘 (로고의 별 모티브) |
| `robots.txt` · `sitemap.xml` · `site.webmanifest` | 검색엔진·PWA 기본 설정 |

## 공식 채널 주소 연결 방법

`app.js` 맨 위 `CHANNELS` 객체에 주소만 넣으면 해당 버튼이 "준비 중"에서 "바로가기"로
자동 전환되며 새 창으로 열립니다.

```js
const CHANNELS = {
  instagram: { url: "https://www.instagram.com/..." },
  x:         { url: "https://x.com/..." },
  facebook:  { url: "https://www.facebook.com/..." },
  band:      { url: "https://band.us/@..." },
  smartstore:{ url: "https://smartstore.naver.com/..." },
};
```

주소가 비어 있는 채널은 클릭해도 이동하지 않는 "준비 중" 상태로 유지됩니다.

## 고칠 때

`styles.css` · `app.js`를 고치면 `index.html`의 `styles.css?v=...` / `app.js?v=...`
버전 숫자도 함께 올려 주세요(브라우저 캐시 때문에 예전 파일이 보일 수 있습니다).
`main` 브랜치에 커밋·푸시하면 1~2분 안에 GitHub Pages에 반영됩니다.

## 참고 정보

- 네이버 플레이스: https://naver.me/GHZQFnEX
- 주소: 서울특별시 성동구 마장로35다길 10 (마장동축산물시장 내)
- 취급: 식육부산물 전문 도·소매 / 2008년 시작
