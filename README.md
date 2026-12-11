# KLESIS × BUHEUNG 2008 — 공식 홈페이지

클레시스 × 부흥 2008 (마장동 부흥부산물 리뉴얼 브랜드)의 홈페이지입니다.

- **배포 주소**: https://gaeun-song0323.github.io/klesis_buheung/
- **저장소**: https://github.com/gaeun-song0323/klesis_buheung
- 구성: **클릭형 탭 전환** — Home(Hero·마무리) / Story(Brand Story · 3가지 약속 · 연혁) / **Menu(소 10부위·돼지 10부위 도식 · 품목 8종 · 고르는 법)** / **Order(주문서 작성)** / **Reviews(네이버 리뷰 · 후기 미리보기)** / **Visit(3사 지도 길찾기)**. 탭을 누르면 해당 화면만 표시되고 URL 해시(`#home` `#story` `#menu` `#order` `#reviews` `#visit`)와 동기화됩니다.

## 파일 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 페이지 본문과 메타태그(OG, Twitter, JSON-LD) |
| `styles.css` | 다크 럭셔리 스타일 (딥 블랙 #050505 / 골드 #D4AF37·#E5C158) |
| `app.js` | 채널 링크, 탭(뷰) 전환·해시 라우팅, 부위 도식, 품목 필터, 주문서 계산, 후기 저장 |
| `assets/logo.png` · `logo.webp` · `logo-600.*` | 로고 원본에서 검은 배경을 투명하게 처리한 메인 비주얼 |
| `assets/menu-*.jpg` · `.webp` | 메뉴 사진 8종 (AI 생성 이미지, 1200×1200) |
| `assets/cut-cow.svg` · `cut-pig.svg` | 소·돼지 부위 도식 실루엣 (골드 라인) |
| `assets/og-image.jpg` | 카카오톡·SNS 공유 썸네일 (1200×630) |
| `assets/favicon.ico` · `favicon-32/64.png` · `apple-touch-icon.png` · `icon-512.png` | 파비콘·앱 아이콘 (로고의 별 모티브) |
| `robots.txt` · `sitemap.xml` · `site.webmanifest` | 검색엔진·PWA 기본 설정 |

## 자주 고치는 곳

### 1) 매장 전화번호
`app.js` 맨 위 `STORE` 한 곳만 바꾸면 전화·문자 링크 전체에 반영됩니다.

```js
const STORE = { phone: "02-2292-2210", phoneDial: "+82222922210" };
```

(현재 번호는 네이버 플레이스 '부흥부산물'에 등록된 매장 번호입니다.)

### 2) 품목·가격 (예시 → 실제 가격)
품목 카드는 `index.html`의 `<article class="menu-card" …>` 하나가 한 품목입니다.
아래 세 곳만 고치면 화면·주문서·합계 계산이 함께 바뀝니다.

```html
<article class="menu-card" id="m-beef-deungsim"
         data-menu="m-beef-deungsim"        <!-- 주문서 연결 키 -->
         data-name="수입산 소 등심·부채살"    <!-- 주문서에 찍히는 이름 -->
         data-animal="beef"                 <!-- beef | pork -->
         data-cat="imported beef"           <!-- 필터 분류: domestic | imported | beef | pork (공백으로 여러 분류) -->
         data-offers="600g:15000:팩,1kg:24000:kg">  <!-- 용량:가격:단위 -->
```

- `data-offers` 형식: `용량:가격:단위` 를 쉼표로 구분 (`단위`는 `kg` / `팩` / `세트` / `박스`)
- **취급 범위**: 소매(가정용 소포장)와 도매(업소·식당용 5kg·10kg 박스) 모두 가능. 품목은 **국내산·수입산** 소·돼지 정육·뼈 부위로 한정합니다.
- 카드 안의 `<h3>`, `menu-card__use`(사용 용도), `menu-card__price`(화면 표시 가격)도 같이 고쳐 주세요.
- 가격을 실제 값으로 바꾼 뒤에는 `.notice`의 "예시" 안내 문구를 알맞게 수정하거나 지우면 됩니다.

### 3) 배송비·수령 방식
`index.html`의 수령 방식 라디오 3개에 `data-fee`(배송비), `data-free-over`(무료 기준 금액)가 있습니다.

```html
<input type="radio" name="fulfil" value="전국 택배" data-fee="4000" data-free-over="50000">
```

### 4) 공식 채널 주소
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

### 5) 부위 설명 문구
`app.js`의 `CUTS` 객체(부위별 이름 · 용도 · 가격 예시 · 설명)를 고치면
부위 표시를 눌렀을 때 나오는 설명 카드가 바뀝니다.

## 주문·후기 저장 방식 (정적 사이트)

- **주문서**: 서버가 없으므로 결제·주문 저장은 하지 않습니다. 입력값으로 주문서 요약을 만들어
  클립보드에 복사하고, `sms:`(문자) · `tel:`(전화) 링크로 매장에 보내는 방식입니다.
  카카오톡 채널 주문은 추후 연결 예정입니다.
- **후기**: 브라우저 `localStorage`(`klesis_buheung_reviews_v1`)에만 저장되는 미리보기입니다.
  다른 기기·다른 방문자에게는 보이지 않으며, 실제 공개 후기는 네이버 플레이스에 남깁니다.

## 체험용 회원 · 포인트 (Membership demo)

2027년 6월 정식 오픈 전 화면 체험용으로, **이 기기 브라우저에만** 저장되는 회원·포인트 기능입니다.
실제 회원가입이나 결제·적립과는 무관하며, 화면 상단에 체험용 고지가 항상 표시됩니다.

- **진입**: 헤더 오른쪽 `로그인 · 가입` / `○○님 · 3,000P` 버튼 → `#member` 화면
- **저장 키**: `klesis_buheung_member_accounts_v1`(계정·포인트 내역), `klesis_buheung_member_session_v1`(로그인 세션)
- **체험 규칙(코드 상단 상수)**: `WELCOME_POINT` 3,000P · `REVIEW_POINT` 500P · 주문 적립은 등급별 `GRADES`(BASIC 3% / FAMILY 5% / MASTER 7%)
- **주문서 연동**: 로그인 상태에서 보유 포인트를 사용하면 상품 금액까지만 차감되고, 결제 예정 금액의 적립률만큼 포인트가 쌓입니다.
- **후기 연동**: 로그인 상태에서 후기를 남기면 500P가 적립됩니다.
- **초기화**: `#member` 화면의 `체험 데이터 초기화`(두 번 눌러 확인)로 계정·포인트·세션을 지울 수 있습니다.
  후기 미리보기(`klesis_buheung_reviews_v1`)는 초기화 대상이 아닙니다.

## 배포

`main` 브랜치에 커밋·푸시하면 1~2분 안에 GitHub Pages에 반영됩니다.
`styles.css` · `app.js`를 고치면 `index.html`의 `?v=...` 버전 숫자도 함께 올려 주세요
(브라우저 캐시 때문에 예전 파일이 보일 수 있습니다).

## 참고 정보

- 네이버 플레이스: https://naver.me/GHZQFnEX (평점 4.29 · 리뷰 314개, 2026. 12. 기준)
- 주소: 서울특별시 성동구 마장로35다길 10 (마장동축산물시장 내)
- 전화: 02-2292-2210
- 취급: 국내산·수입산 소·돼지 정육 도·소매 / 2008년 시작

## 이미지·도식 출처

- 메뉴 사진 8종: 이 사이트를 위해 AI로 생성한 이미지
- 부위 도식 실루엣: Wikimedia Commons의 퍼블릭 도메인 자료를 골드 라인으로 재구성해 사용
  - 소: `201409 cow.svg` (DBCLS 統合TV · Sebastian Wallroth, CC0)
  - 돼지: `Pig silhouette 02.svg` (LadyofHats, 퍼블릭 도메인)
