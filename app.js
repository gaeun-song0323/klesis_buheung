/* KLESIS × BUHEUNG 2008 — site script
   -------------------------------------------------------------
   · 공식 채널 주소가 생기면 아래 CHANNELS 의 url 만 채우면 됩니다.
     url 이 빈 채널은 "준비 중" 상태로 남고, 주소를 넣는 순간
     자동으로 바로가기 링크로 바뀝니다.
   · 품목·가격은 index.html 의 각 .menu-card 의 data-offers 에서
     읽어 주문서 선택지와 합계 계산에 씁니다.
     형식: "용량:가격:단위,용량:가격:단위"  (예: 1kg:27000:kg,600g:17000:팩 / 5kg:52000:박스)
   · 매장 전화번호는 STORE.phone 한 곳만 바꾸면 화면 전체에 반영됩니다.
------------------------------------------------------------- */
const CHANNELS = {
  instagram: { url: "" },   // 예: "https://www.instagram.com/klesis_buheung"
  x: { url: "" },           // 예: "https://x.com/klesis_buheung"
  facebook: { url: "" },    // 예: "https://www.facebook.com/klesisbuheung"
  band: { url: "" },        // 예: "https://band.us/@klesisbuheung"
  smartstore: { url: "" },  // 예: "https://smartstore.naver.com/klesisbuheung"
};

const STORE = {
  phone: "02-2292-2210",
  phoneDial: "+82222922210",
};

/* 소·돼지 부위 도식에서 부위를 눌렀을 때 보여 줄 설명
   (정육·뼈 부위만 안내합니다) */
const CUTS = {
  "beef-moksim": {
    label: "BEEF CUT · 01",
    name: "목심",
    en: "CHUCK",
    use: ["스테이크", "구이", "불고기"],
    price: "1kg 19,000원~",
    desc: "운동량이 많은 부위라 육향이 진하고 씹는 맛이 살아 있습니다. 스테이크·구이·불고기에 두루 쓰고, 얇게 손질하면 불고기로도 좋습니다.",
    order: true,
  },
  "beef-deungsim": {
    label: "BEEF CUT · 02",
    name: "등심",
    en: "SIRLOIN",
    use: ["스테이크", "등심구이"],
    price: "수입산 1kg 24,000원~",
    desc: "마블링과 육즙이 풍부해 구이와 스테이크에 가장 잘 어울립니다. 두께 1.5cm·2.5cm로 맞춰 드립니다.",
    menu: "m-beef-deungsim",
  },
  "beef-chaekkeut": {
    label: "BEEF CUT · 03",
    name: "채끝",
    en: "STRIP LOIN",
    use: ["스테이크", "로스구이"],
    price: "1kg 26,000원~",
    desc: "육향이 진하고 적당한 씹는 맛이 있어 스테이크·로스구이에 좋습니다. 결을 따라 손질해 구이용으로 준비합니다.",
    order: true,
  },
  "beef-ansim": {
    label: "BEEF CUT · 04",
    name: "안심",
    en: "TENDERLOIN",
    use: ["고급 스테이크", "로스구이", "이유식"],
    price: "1kg 32,000원~",
    desc: "가장 부드럽고 지방이 적어 담백합니다. 아이 이유식이나 고급 스테이크에 적합하며, 통째로도 스테이크용으로 손질해 드립니다.",
    order: true,
  },
  "beef-udun": {
    label: "BEEF CUT · 05",
    name: "우둔",
    en: "ROUND",
    use: ["산적", "장조림", "육포", "불고기", "육회"],
    price: "1kg 15,000원~",
    desc: "지방이 적고 단백질이 풍부해 장조림·산적·육회·육포에 좋습니다. 결이 곧아 얇게 썰어 쓰기 좋습니다.",
    order: true,
  },
  "beef-seoldo": {
    label: "BEEF CUT · 06",
    name: "설도",
    en: "TOPSIDE",
    use: ["산적", "조림", "육포"],
    price: "1kg 14,000원~",
    desc: "살코기 위주로 담백하고 결이 살아 있어 산적·조림·육포에 어울립니다. 지방을 정돈해 깔끔하게 손질합니다.",
    order: true,
  },
  "beef-apdari": {
    label: "BEEF CUT · 07",
    name: "앞다리",
    en: "SHOULDER",
    use: ["육회", "스튜", "탕", "장조림", "불고기"],
    price: "1kg 13,000원~",
    desc: "결이 고르고 활용도가 높아 탕·스튜·불고기·장조림·육회까지 두루 씁니다. 업소용은 박스 단위로도 나갑니다.",
    order: true,
  },
  "beef-galbi": {
    label: "BEEF CUT · 08",
    name: "갈비",
    en: "SHORT RIBS",
    use: ["불갈비", "찜", "탕", "구이"],
    price: "수입산 1kg 19,000원~",
    desc: "뼈 사이 고소한 풍미가 깊어 갈비찜·갈비탕·불갈비 구이에 좋습니다. 찜용은 두툼하게, 구이용은 칼집을 넣어 손질합니다.",
    menu: "m-beef-galbi",
  },
  "beef-satae": {
    label: "BEEF CUT · 09",
    name: "사태",
    en: "SHANK",
    use: ["육회", "탕", "스튜", "찜"],
    price: "수입산 1kg 13,000원~",
    desc: "지방이 적고 쫄깃한 힘줄이 있어 오래 끓이는 탕·스튜·찜이나 장조림에 알맞습니다. 국거리로 얇게도 손질합니다.",
    menu: "m-beef-yangji",
  },
  "beef-yangji": {
    label: "BEEF CUT · 10",
    name: "양지",
    en: "BRISKET",
    use: ["국거리", "스튜", "분쇄육"],
    price: "수입산 1kg 13,000원~",
    desc: "결이 있고 오래 끓일수록 진하고 고소한 맛이 우러나 국거리·탕에 최적화된 부위입니다. 기름을 정돈해 국거리용으로 손질합니다.",
    menu: "m-beef-yangji",
  },
  "pork-mok": {
    label: "PORK CUT · 01",
    name: "목살",
    en: "NECK",
    use: ["소금구이", "보쌈", "주물럭"],
    price: "국내산 1kg 21,000원~",
    desc: "여러 근육과 지방층이 어우러져 풍미가 좋고 탄력 있는 식감입니다. 소금구이·보쌈·주물럭에 두루 쓰며, 두께를 골라 손질해 드립니다.",
    menu: "m-pork-mok",
  },
  "pork-deungsim": {
    label: "PORK CUT · 02",
    name: "등심",
    en: "PORK LOIN",
    use: ["돈가스", "스테이크", "불고기", "찌개"],
    price: "1kg 18,000원~",
    desc: "지방이 적고 담백하며 연해 튀김·조리에 쓰기 좋은 부위입니다. 돈가스용으로 두툼하게, 불고기용으로 얇게 손질해 드립니다.",
    order: true,
  },
  "pork-ansim": {
    label: "PORK CUT · 03",
    name: "안심",
    en: "TENDERLOIN",
    use: ["장조림", "돈가스", "꼬치구이", "탕수육"],
    price: "1kg 22,000원~",
    desc: "등심보다 더 부드럽고 지방이 적어 깔끔한 맛이 납니다. 장조림·돈가스·꼬치구이·탕수육에 잘 어울립니다.",
    order: true,
  },
  "pork-galbi": {
    label: "PORK CUT · 04",
    name: "갈비",
    en: "PORK RIBS",
    use: ["구이", "갈비찜"],
    price: "1kg 15,000원~",
    desc: "적당한 지방과 깊은 감칠맛이 살아 있는 부위입니다. 구이용은 칼집을 넣어, 갈비찜용은 두툼하게 손질합니다.",
    order: true,
  },
  "pork-galmaegi": {
    label: "PORK CUT · 05",
    name: "갈매기살",
    en: "SKIRT / DIAPHRAGM",
    use: ["구이"],
    price: "1kg 24,000원~",
    desc: "돼지 가로막(횡격막) 부위로 힘살이 있어 쫄깃한 식감이 매력적인 특수부위입니다. 구이로 가장 맛있게 즐길 수 있습니다.",
    order: true,
  },
  "pork-samgyeop": {
    label: "PORK CUT · 06",
    name: "삼겹살",
    en: "PORK BELLY",
    use: ["구이", "로스트", "수육", "조림"],
    price: "국내산 1kg 22,000원~",
    desc: "지방과 살코기가 층층이 겹쳐 고소하고 진한 풍미가 나는 부위입니다. 구이용 1.2cm, 수육용 3cm로 맞춰 드립니다.",
    menu: "m-pork-samgyeop",
  },
  "pork-apdari": {
    label: "PORK CUT · 07",
    name: "앞다리살",
    en: "SHOULDER",
    use: ["불고기", "찌개", "수육", "보쌈"],
    price: "국내산 1kg 11,500원~",
    desc: "지방과 살코기 비율이 적당해 다양한 요리에 두루 쓰입니다. 불고기·찌개·수육·보쌈용으로 알맞게 손질합니다.",
    menu: "m-pork-shoulder",
  },
  "pork-dwitdari": {
    label: "PORK CUT · 08",
    name: "뒷다리살",
    en: "LEG & HAM",
    use: ["수육", "보쌈", "장조림", "햄"],
    price: "1kg 9,500원~",
    desc: "지방이 적고 담백해 가격 부담 없이 즐기기 좋은 실속형 부위입니다. 수육·보쌈·장조림·햄용으로 쓰입니다.",
    menu: "m-pork-shoulder",
  },
  "pork-satae": {
    label: "PORK CUT · 09",
    name: "사태",
    en: "SHANK",
    use: ["장조림", "찌개", "수육"],
    price: "1kg 9,000원~",
    desc: "운동량이 많아 결이 살아 있고 쫀득한 식감이 매력적인 부위입니다. 장조림·찌개·수육에 알맞게 손질해 드립니다.",
    order: true,
  },
  "pork-special": {
    label: "PORK CUT · 10",
    name: "항정살 · 가브리살",
    en: "JOWL & COLLAR",
    use: ["특수부위 구이"],
    price: "1kg 24,000원~",
    desc: "목덜미(항정살)는 쫄깃하고 고소하며, 등심덧살(가브리살)은 부드럽고 진한 풍미가 있습니다. 특수부위 구이로 즐겨 보세요.",
    menu: "m-pork-mok",
  },
};

(function () {
  "use strict";

  /* 0. 공통 도우미 ------------------------------------------------ */
  const won = (n) => Number(n).toLocaleString("ko-KR") + "원";
  const pad2 = (n) => String(n).padStart(2, "0");
  const $ = (sel, root) => (root || document).querySelector(sel);

  /* 1. 채널 링크 연결 ------------------------------------------------ */
  document.querySelectorAll("[data-channel]").forEach(function (el) {
    const key = el.getAttribute("data-channel");
    const conf = CHANNELS[key];
    const state = el.querySelector(".channel__state");
    if (conf && conf.url) {
      el.href = conf.url;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
      el.classList.remove("is-soon");
      el.classList.add("is-live");
      el.removeAttribute("aria-disabled");
      el.setAttribute("aria-label", el.querySelector(".channel__name").textContent + " 공식 채널 열기 (새 창)");
      if (state) state.textContent = "바로가기";
    } else {
      el.addEventListener("click", function (e) { e.preventDefault(); });
    }
  });

  /* 전화 링크 일괄 반영 */
  document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
    a.href = "tel:" + STORE.phoneDial;
    if (a.textContent.indexOf("02-") !== -1 && a.closest(".info-list, .channels, .site-footer")) {
      a.textContent = STORE.phone;
    }
  });

  /* 2. 뷰(탭) 전환 — 클릭하면 해당 화면만 표시 ------------------------ */
  const VIEW_ALIAS = {
    home: "home", top: "home", main: "home",
    story: "story", brand: "story", about: "story",
    menu: "menu", order: "order", booking: "order",
    reviews: "reviews", review: "reviews",
    visit: "visit", location: "visit", contact: "visit",
    member: "member", login: "member", join: "member", mypage: "member", points: "member",
  };
  const VIEW_NAMES = ["home", "story", "menu", "order", "reviews", "member", "visit"];
  const viewEls = {};
  Array.prototype.forEach.call(document.querySelectorAll("[data-view]"), function (el) {
    viewEls[el.getAttribute("data-view")] = el;
  });

  const header = document.getElementById("header");
  const navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a, .dock a"));
  const reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  let currentView = null;

  function viewOf(raw) {
    const key = String(raw || "").toLowerCase();
    return Object.prototype.hasOwnProperty.call(VIEW_ALIAS, key) ? VIEW_ALIAS[key] : null;
  }

  function withInstantScroll(fn) {
    const root = document.documentElement;
    const prev = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    fn();
    root.style.scrollBehavior = prev;
  }

  function scrollPageTop() {
    withInstantScroll(function () { window.scrollTo(0, 0); });
  }

  function scrollToEl(el, offset) {
    if (!el) return;
    const top = el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset) - (offset || 0);
    withInstantScroll(function () { window.scrollTo(0, Math.max(0, Math.round(top))); });
  }

  function headerOffset() {
    return (header ? header.offsetHeight : 70) + 14;
  }

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", currentView !== "home" || (window.scrollY || window.pageYOffset) > 24);
  }

  function revealWithin(el) {
    if (!el) return;
    Array.prototype.forEach.call(el.querySelectorAll(".reveal:not(.is-in)"), function (node) {
      const r = node.getBoundingClientRect();
      if (r.top < (window.innerHeight || 0) * 0.96 && r.bottom > -40) node.classList.add("is-in");
    });
  }

  function showView(name, opts) {
    opts = opts || {};
    name = viewOf(name) || "home";
    const el = viewEls[name];
    if (!el) return;
    VIEW_NAMES.forEach(function (key) {
      if (viewEls[key]) viewEls[key].classList.toggle("is-active", key === name);
    });
    currentView = name;
    navLinks.forEach(function (a) {
      const on = viewOf((a.getAttribute("href") || "").replace(/^#/, "")) === name;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    updateHeader();
    if (!opts.keepScroll) scrollPageTop();
    window.requestAnimationFrame(function () { revealWithin(el); });
    window.setTimeout(function () { revealWithin(el); }, 150);
  }

  function resolveHash() {
    let raw = "";
    try { raw = decodeURIComponent((location.hash || "").replace(/^#/, "")); }
    catch (err) { raw = (location.hash || "").replace(/^#/, ""); }
    if (!raw) return { name: "home", el: null };
    const byAlias = viewOf(raw);
    if (byAlias) return { name: byAlias, el: null };
    const el = document.getElementById(raw);
    if (el) {
      const owner = el.closest ? el.closest("[data-view]") : null;
      return { name: owner ? owner.getAttribute("data-view") : "home", el: el };
    }
    return { name: "home", el: null };
  }

  function route() {
    const found = resolveHash();
    showView(found.name, { keepScroll: !!found.el });
    if (found.el) {
      window.setTimeout(function () { scrollToEl(found.el, headerOffset()); }, 40);
    }
  }

  function go(name, opts) {
    const target = viewOf(name) || "home";
    const hash = "#" + target;
    if ((location.hash || "") !== hash) {
      try { history.pushState({ view: target }, "", hash); }
      catch (err) { location.hash = target; }
    }
    showView(target, opts);
  }

  /* 내부 해시 링크는 모두 뷰 전환으로 처리 (뒤로가기·직접 링크는 hashchange/popstate) */
  document.addEventListener("click", function (e) {
    const a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a || a.hasAttribute("download")) return;
    const raw = (a.getAttribute("href") || "").replace(/^#/, "");
    if (!raw) return;
    if (!viewOf(raw) && !document.getElementById(raw)) return;
    e.preventDefault();
    if (viewOf(raw)) {
      go(raw);
    } else if ((location.hash || "") === "#" + raw) {
      route();
    } else {
      location.hash = raw;
    }
  });

  window.addEventListener("hashchange", route);
  window.addEventListener("popstate", route);
  if ("scrollRestoration" in history) {
    try { history.scrollRestoration = "manual"; } catch (err) { /* 무시 */ }
  }
  if (!location.hash) {
    try { history.replaceState({ view: "home" }, "", "#home"); } catch (err) { /* 무시 */ }
  }
  route();

  /* 3. 등장 애니메이션 ---------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  revealEls.forEach(function (el) {
    const delay = el.getAttribute("data-delay");
    if (delay) el.style.setProperty("--d", delay + "ms");
  });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* 4. 헤더 스크롤 상태 --------------------------------------------- */
  let lastY = -1;
  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (y === lastY) return;
    lastY = y;
    updateHeader();
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* 5. 부위 도식 ---------------------------------------------------- */
  const cutDots = Array.prototype.slice.call(document.querySelectorAll("[data-cut]"));
  const cutPanel = document.getElementById("cut-panel");
  const menuCards = Array.prototype.slice.call(document.querySelectorAll(".menu-card"));

  function clearCardFocus() {
    menuCards.forEach((c) => c.classList.remove("is-focus"));
  }

  /* 부위 도식 → 메뉴 탭의 해당 품목 카드로 이동 */
  function openMenuCard(menuId) {
    go("menu");
    const card = document.getElementById(menuId);
    if (!card) return;
    if (card.classList.contains("is-hidden")) {
      const allPill = document.querySelector('[data-filter="all"]');
      if (allPill) allPill.click();
    }
    clearCardFocus();
    card.classList.add("is-focus");
    window.setTimeout(function () {
      card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }, 80);
    window.setTimeout(function () { card.classList.remove("is-focus"); }, 4200);
  }

  function renderCut(id) {
    const cut = CUTS[id];
    if (!cut || !cutPanel) return;
    cutPanel.textContent = "";

    const kicker = document.createElement("p");
    kicker.className = "cutmap__panel-kicker";
    kicker.textContent = cut.label;

    const name = document.createElement("h3");
    name.className = "cutmap__panel-name";
    name.textContent = cut.name;

    const en = document.createElement("p");
    en.className = "cutmap__panel-en";
    en.textContent = cut.en;

    const desc = document.createElement("p");
    desc.className = "cutmap__panel-desc";
    desc.textContent = cut.desc;

    const meta = document.createElement("ul");
    meta.className = "cutmap__panel-meta";
    cut.use.forEach(function (u) {
      const li = document.createElement("li");
      li.textContent = u;
      meta.appendChild(li);
    });
    const priceLi = document.createElement("li");
    priceLi.className = "is-price";
    priceLi.textContent = cut.price + " (예시)";
    meta.appendChild(priceLi);

    cutPanel.appendChild(kicker);
    cutPanel.appendChild(name);
    cutPanel.appendChild(en);
    cutPanel.appendChild(desc);
    cutPanel.appendChild(meta);

    if (!cut.menu && cut.order) {
      const link = document.createElement("button");
      link.type = "button";
      link.className = "cutmap__panel-link";
      link.innerHTML = '<span>이 부위로 주문 문의</span><span aria-hidden="true">→</span>';
      link.addEventListener("click", function () {
        go("order");
        if (select) select.focus({ preventScroll: true });
      });
      cutPanel.appendChild(link);
      return;
    }

    if (cut.menu) {
      const link = document.createElement("button");
      link.type = "button";
      link.className = "cutmap__panel-link";
      link.innerHTML = '<span>이 부위 품목 보기</span><span aria-hidden="true">→</span>';
      link.addEventListener("click", function () { openMenuCard(cut.menu); });
      cutPanel.appendChild(link);
    }
  }

  function selectCut(id, btn) {
    cutDots.forEach(function (d) {
      const on = d === btn;
      d.classList.toggle("is-active", on);
      d.setAttribute("aria-pressed", on ? "true" : "false");
    });
    clearCardFocus();
    const cut = CUTS[id];
    if (cut && cut.menu) {
      const card = document.getElementById(cut.menu);
      if (card) card.classList.add("is-focus");
    }
    renderCut(id);
  }

  cutDots.forEach(function (btn) {
    btn.setAttribute("aria-pressed", "false");
    btn.addEventListener("click", function () { selectCut(btn.getAttribute("data-cut"), btn); });
  });

  /* 6. 품목 필터 ---------------------------------------------------- */
  const pills = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  pills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      const f = pill.getAttribute("data-filter");
      pills.forEach(function (p) {
        const on = p === pill;
        p.classList.toggle("is-active", on);
        p.setAttribute("aria-pressed", on ? "true" : "false");
      });
      menuCards.forEach(function (card) {
        const cats = (card.getAttribute("data-cat") || "").split(/\s+/);
        const show = f === "all" || cats.indexOf(f) !== -1;
        card.classList.toggle("is-hidden", !show);
      });
    });
  });

  /* 6-5. 체험용 회원 · 포인트 (localStorage) -------------------------- */
  const MEMBER_ACCOUNTS_KEY = "klesis_buheung_member_accounts_v1";
  const MEMBER_SESSION_KEY = "klesis_buheung_member_session_v1";
  const WELCOME_POINT = 3000;
  const REVIEW_POINT = 500;
  const DEMO_PHONE = "01000000000";
  const GRADES = [
    { key: "BASIC", min: 0, rate: 3, cond: "가입 시" },
    { key: "FAMILY", min: 300000, rate: 5, cond: "누적 30만 원 이상" },
    { key: "MASTER", min: 1000000, rate: 7, cond: "누적 100만 원 이상" },
  ];

  const headerMember = document.getElementById("header-member");
  const headerMemberLabel = document.getElementById("header-member-label");
  const memberAuth = document.getElementById("member-auth");
  const memberPanel = document.getElementById("member-panel");
  const joinForm = document.getElementById("join-form");
  const joinMsg = document.getElementById("join-msg");
  const loginForm = document.getElementById("login-form");
  const loginMsg = document.getElementById("login-msg");
  const demoLoginBtn = document.getElementById("demo-login");
  const toastEl = document.getElementById("toast");
  const memberNameEl = document.getElementById("member-name");
  const memberPhoneEl = document.getElementById("member-phone");
  const memberGradeBadge = document.getElementById("member-grade-badge");
  const memberPointsEl = document.getElementById("member-points");
  const memberNextEl = document.getElementById("member-next");
  const memberGradeEl = document.getElementById("member-grade");
  const memberSpentEl = document.getElementById("member-spent");
  const memberSinceEl = document.getElementById("member-since");
  const pointLogEl = document.getElementById("point-log");
  const memberLogoutBtn = document.getElementById("member-logout");
  const memberResetBtn = document.getElementById("member-reset");
  const memberMsgEl = document.getElementById("member-msg");

  const digitsOf = (v) => String(v == null ? "" : v).replace(/[^0-9]/g, "");
  const wonP = (n) => Number(n || 0).toLocaleString("ko-KR") + "P";
  const dayLabel = () => {
    const d = new Date();
    return d.getFullYear() + ". " + pad2(d.getMonth() + 1) + ". " + pad2(d.getDate()) + ".";
  };
  const stampLabel = () => {
    const d = new Date();
    return dayLabel() + " " + pad2(d.getHours()) + ":" + pad2(d.getMinutes());
  };
  const phoneLabel = (v) => {
    const s = digitsOf(v);
    if (s.length === 11) return s.slice(0, 3) + "-" + s.slice(3, 7) + "-" + s.slice(7);
    if (s.length === 10) return s.slice(0, 3) + "-" + s.slice(3, 6) + "-" + s.slice(6);
    return s || "-";
  };

  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const value = JSON.parse(raw);
      return value == null ? fallback : value;
    } catch (err) { return fallback; }
  }

  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) { /* 저장 불가 시 무시 */ }
  }

  let accounts = readStore(MEMBER_ACCOUNTS_KEY, {});
  if (!accounts || typeof accounts !== "object" || Array.isArray(accounts)) accounts = {};
  let sessionPhone = String(readStore(MEMBER_SESSION_KEY, "") || "");

  function persistAccounts() { writeStore(MEMBER_ACCOUNTS_KEY, accounts); }

  function currentAccount() {
    if (!sessionPhone) return null;
    const acc = accounts[sessionPhone];
    return acc && typeof acc === "object" ? acc : null;
  }

  function gradeOf(acc) {
    const spent = Number(acc && acc.spent) || 0;
    let grade = GRADES[0];
    GRADES.forEach(function (g) { if (spent >= g.min) grade = g; });
    return grade;
  }

  function nextGradeOf(acc) {
    const grade = gradeOf(acc);
    return GRADES[GRADES.indexOf(grade) + 1] || null;
  }

  function addPointEntry(acc, type, label, amount) {
    const delta = Math.round(Number(amount) || 0);
    acc.points = Math.max(0, Math.round((Number(acc.points) || 0) + delta));
    if (!Array.isArray(acc.history)) acc.history = [];
    acc.history.unshift({
      id: String(Date.now()) + "-" + Math.random().toString(16).slice(2, 7),
      type: type,
      label: label,
      amount: delta,
      balance: acc.points,
      at: stampLabel(),
    });
    if (acc.history.length > 80) acc.history.length = 80;
    return acc.points;
  }

  function createAccount(phone, name, nickname) {
    const acc = {
      phone: phone,
      name: name,
      nickname: nickname || "",
      points: 0,
      spent: 0,
      since: dayLabel(),
      history: [],
    };
    accounts[phone] = acc;
    addPointEntry(acc, "welcome", "신규 가입 웰컴 포인트", WELCOME_POINT);
    persistAccounts();
    return acc;
  }

  function displayName(acc) {
    const value = String((acc && (acc.nickname || acc.name)) || "회원").trim();
    return value.length > 8 ? value.slice(0, 8) + "…" : value;
  }

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-on");
    if (toast.timer) window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(function () { toastEl.classList.remove("is-on"); }, 3600);
  }

  function setMsg(el, text, isError) {
    if (!el) return;
    el.textContent = text || "";
    el.classList.toggle("is-error", !!isError);
  }

  function renderHeaderMember() {
    const acc = currentAccount();
    if (headerMemberLabel) {
      const full = headerMemberLabel.querySelector(".header-member__full");
      const short = headerMemberLabel.querySelector(".header-member__short");
      const fullText = acc ? displayName(acc) + "님 · " + wonP(acc.points) : "로그인 · 가입";
      const shortText = acc ? wonP(acc.points) : "로그인";
      if (full && short) {
        full.textContent = fullText;
        short.textContent = shortText;
      } else {
        headerMemberLabel.textContent = fullText;
      }
    }
    if (headerMember) {
      headerMember.classList.toggle("is-logged", !!acc);
      headerMember.setAttribute("title", acc ? "체험용 마이페이지 · 보유 " + wonP(acc.points) : "체험용 회원가입·로그인");
      headerMember.setAttribute("aria-label", (acc ? displayName(acc) + "님, 보유 " + wonP(acc.points) + " · " : "") + "체험용 회원·포인트 마이페이지");
    }
  }

  function renderPointLog(acc) {
    if (!pointLogEl) return;
    pointLogEl.textContent = "";
    const list = acc && Array.isArray(acc.history) ? acc.history : [];
    if (!list.length) {
      const li = document.createElement("li");
      li.className = "point-log__empty";
      li.textContent = "아직 포인트 내역이 없습니다.";
      pointLogEl.appendChild(li);
      return;
    }
    list.forEach(function (entry) {
      const delta = Number(entry.amount) || 0;
      const li = document.createElement("li");
      const label = document.createElement("span");
      label.className = "point-log__label";
      label.textContent = entry.label || "포인트";
      const amount = document.createElement("span");
      amount.className = "point-log__amt " + (delta >= 0 ? "is-plus" : "is-minus");
      amount.textContent = (delta >= 0 ? "+" : "−") + wonP(Math.abs(delta));
      const meta = document.createElement("span");
      meta.className = "point-log__meta";
      meta.textContent = (entry.at || "") + " · 잔액 " + wonP(entry.balance);
      li.appendChild(label);
      li.appendChild(amount);
      li.appendChild(meta);
      pointLogEl.appendChild(li);
    });
  }

  function renderGradeTable(acc) {
    const current = gradeOf(acc).key;
    Array.prototype.forEach.call(document.querySelectorAll(".grade-table tr[data-grade]"), function (row) {
      row.classList.toggle("is-current", row.getAttribute("data-grade") === current);
    });
  }

  function syncReviewName(acc) {
    const el = document.getElementById("review-name");
    if (el && acc && !el.value.trim()) el.value = String(acc.nickname || acc.name || "").slice(0, 20);
  }

  function renderMember() {
    const acc = currentAccount();
    if (memberAuth) memberAuth.hidden = !!acc;
    if (memberPanel) memberPanel.hidden = !acc;
    renderHeaderMember();
    if (memberMsgEl) setMsg(memberMsgEl, "");
    if (!acc) { renderPointLog(null); return; }
    const grade = gradeOf(acc);
    const next = nextGradeOf(acc);
    if (memberNameEl) memberNameEl.textContent = displayName(acc);
    if (memberPhoneEl) memberPhoneEl.textContent = phoneLabel(acc.phone) + " · 체험 회원";
    if (memberGradeBadge) memberGradeBadge.textContent = grade.key;
    if (memberPointsEl) memberPointsEl.textContent = wonP(acc.points);
    if (memberGradeEl) memberGradeEl.textContent = grade.key + " · " + grade.rate + "% 적립";
    if (memberSpentEl) memberSpentEl.textContent = won(acc.spent || 0);
    if (memberSinceEl) memberSinceEl.textContent = acc.since || "-";
    if (memberNextEl) {
      memberNextEl.textContent = next
        ? "다음 등급 " + next.key + "까지 " + won(Math.max(0, next.min - (Number(acc.spent) || 0))) + " 남았습니다."
        : "최고 등급입니다. 언제나 감사합니다.";
    }
    renderPointLog(acc);
    renderGradeTable(acc);
    syncReviewName(acc);
  }

  function afterSignIn(message) {
    renderMember();
    recalc();
    if (message) toast(message);
  }

  function signIn(phone, message) {
    sessionPhone = String(phone || "");
    writeStore(MEMBER_SESSION_KEY, sessionPhone);
    afterSignIn(message);
  }

  function signOut() {
    sessionPhone = "";
    writeStore(MEMBER_SESSION_KEY, "");
    renderMember();
    recalc();
  }

  if (joinForm) {
    joinForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const nameEl = document.getElementById("join-name");
      const nickEl = document.getElementById("join-nick");
      const phoneEl = document.getElementById("join-phone");
      const name = nameEl ? nameEl.value.trim() : "";
      const nick = nickEl ? nickEl.value.trim() : "";
      const phone = digitsOf(phoneEl && phoneEl.value);
      if (name.length < 1) {
        setMsg(joinMsg, "이름을 적어 주세요.", true);
        if (nameEl) nameEl.focus();
        return;
      }
      if (phone.length < 9) {
        setMsg(joinMsg, "휴대폰 번호를 정확히 적어 주세요. (예: 010-0000-0000)", true);
        if (phoneEl) phoneEl.focus();
        return;
      }
      setMsg(joinMsg, "");
      const existing = accounts[phone];
      if (existing) {
        signIn(phone, "이미 만든 체험 계정으로 로그인했습니다. 보유 " + wonP(existing.points));
        return;
      }
      createAccount(phone, name, nick);
      joinForm.reset();
      signIn(phone, "가입 완료! 웰컴 포인트 3,000P가 적립되었습니다.");
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const phoneEl = document.getElementById("login-phone");
      const phone = digitsOf(phoneEl && phoneEl.value);
      if (phone.length < 9) {
        setMsg(loginMsg, "휴대폰 번호를 정확히 적어 주세요. (예: 010-0000-0000)", true);
        if (phoneEl) phoneEl.focus();
        return;
      }
      const acc = accounts[phone];
      if (!acc) {
        setMsg(loginMsg, "이 기기에 저장된 체험 계정이 없습니다. 위의 체험용 회원가입을 먼저 해 주세요.", true);
        return;
      }
      setMsg(loginMsg, "");
      loginForm.reset();
      signIn(phone, displayName(acc) + "님, 다시 오신 것을 환영합니다. 보유 " + wonP(acc.points));
    });
  }

  if (demoLoginBtn) {
    demoLoginBtn.addEventListener("click", function () {
      let acc = accounts[DEMO_PHONE];
      if (!acc) acc = createAccount(DEMO_PHONE, "체험", "체험단골");
      signIn(DEMO_PHONE, "체험 계정으로 로그인했습니다. 보유 " + wonP(acc.points));
    });
  }

  if (memberLogoutBtn) {
    memberLogoutBtn.addEventListener("click", function () {
      signOut();
      toast("로그아웃했습니다. 체험 포인트는 이 기기에 그대로 남아 있습니다.");
    });
  }

  let resetArmed = false;
  let resetTimer = 0;
  function disarmReset() {
    resetArmed = false;
    if (resetTimer) window.clearTimeout(resetTimer);
    resetTimer = 0;
    if (memberResetBtn) {
      memberResetBtn.textContent = "체험 데이터 초기화";
      memberResetBtn.classList.remove("is-armed");
    }
  }
  if (memberResetBtn) {
    memberResetBtn.addEventListener("click", function () {
      if (!resetArmed) {
        resetArmed = true;
        memberResetBtn.textContent = "한 번 더 누르면 초기화됩니다";
        memberResetBtn.classList.add("is-armed");
        resetTimer = window.setTimeout(disarmReset, 4200);
        return;
      }
      disarmReset();
      accounts = {};
      sessionPhone = "";
      persistAccounts();
      writeStore(MEMBER_SESSION_KEY, "");
      renderMember();
      recalc();
      toast("체험 회원·포인트 데이터를 초기화했습니다.");
    });
  }

  /* 6-6. 포인트 계산 — 주문서 합계와 연동 */

  function pointsView() {
    const base = calc();
    const acc = currentAccount();
    const balance = acc ? Math.max(0, Math.round(Number(acc.points) || 0)) : 0;
    const input = document.getElementById("points-input");
    let want = input ? Math.floor(Number(input.value) || 0) : 0;
    if (!isFinite(want) || want < 0) want = 0;
    const maxUse = Math.min(balance, base.sub);
    const used = Math.min(want, maxUse);
    const payable = Math.max(0, base.total - used);
    const rate = acc ? gradeOf(acc).rate : 3;
    const earn = acc ? Math.floor(payable * rate / 100) : 0;
    return Object.assign({}, base, {
      balance: balance,
      maxUse: maxUse,
      want: want,
      used: used,
      payable: payable,
      rate: rate,
      earn: earn,
      loggedIn: !!acc,
    });
  }

  function syncPointsBox(pv) {
    const box = document.getElementById("points-box");
    const hint = document.getElementById("points-hint");
    if (box) box.hidden = !pv.loggedIn;
    if (hint) hint.hidden = !!pv.loggedIn;
    if (!pv.loggedIn) return;
    const set = function (id, text) { const el = document.getElementById(id); if (el) el.textContent = text; };
    set("points-have", wonP(pv.balance));
    set("points-cap", "사용 가능 " + wonP(pv.maxUse));
    set("points-used", "−" + wonP(pv.used));
    set("points-payable", won(pv.payable));
    set("points-rate", String(pv.rate));
    set("points-earn", "+" + wonP(pv.earn));
  }

  function commitPoints(pv) {
    const acc = currentAccount();
    if (!acc || !pv.offer) return 0;
    const item = pv.offer.name + " " + pv.offer.size;
    if (pv.used > 0) addPointEntry(acc, "use", "주문 사용 · " + item, -pv.used);
    if (pv.earn > 0) addPointEntry(acc, "earn", "주문 적립 · " + item, pv.earn);
    acc.spent = (Number(acc.spent) || 0) + pv.payable;
    persistAccounts();
    return pv.earn;
  }

  /* 7. 주문서 ------------------------------------------------------- */
  const form = document.getElementById("order-form");
  const select = document.getElementById("order-item");
  const qtyInput = document.getElementById("order-qty");
  const qtyHint = document.getElementById("order-qty-hint");
  const dateInput = document.getElementById("order-date");
  const nameInput = document.getElementById("order-name");
  const phoneInput = document.getElementById("order-phone");
  const memoInput = document.getElementById("order-memo");
  const orderMsg = document.getElementById("order-msg");
  const sumItem = document.getElementById("sum-item");
  const sumQty = document.getElementById("sum-qty");
  const sumSub = document.getElementById("sum-sub");
  const sumFee = document.getElementById("sum-fee");
  const sumTotal = document.getElementById("sum-total");
  const summarySms = document.getElementById("order-sms");
  const ptsInput = document.getElementById("points-input");
  const ptsAll = document.getElementById("points-all");
  const resultBox = document.getElementById("order-result");
  const resultPre = document.getElementById("order-result-text");
  const resultSms = document.getElementById("result-sms");
  const copyBtn = document.getElementById("copy-order");
  const editBtn = document.getElementById("result-edit");

  /* 7-1. 카드의 data-offers 로 주문 선택지 구성 */
  const groups = { beef: null, pork: null };
  if (select) {
    select.textContent = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "품목을 선택해 주세요";
    select.appendChild(placeholder);

    groups.beef = document.createElement("optgroup");
    groups.beef.label = "소고기 · 국내산/수입산";
    groups.pork = document.createElement("optgroup");
    groups.pork.label = "돼지고기 · 국내산/수입산";

    menuCards.forEach(function (card) {
      const menuId = card.getAttribute("data-menu");
      const name = card.getAttribute("data-name");
      const animal = card.getAttribute("data-animal") === "pork" ? "pork" : "beef";
      const offers = (card.getAttribute("data-offers") || "").split(",");
      card._offers = [];
      offers.forEach(function (raw, i) {
        const parts = raw.split(":");
        if (parts.length < 3) return;
        const offer = { size: parts[0], price: Number(parts[1]), unit: parts[2], name: name, menu: menuId };
        card._offers.push(offer);
        const opt = document.createElement("option");
        opt.value = menuId + "::" + i;
        opt.textContent = name + " · " + offer.size + " — " + won(offer.price);
        opt.dataset.menu = menuId;
        opt.dataset.name = name;
        opt.dataset.size = offer.size;
        opt.dataset.price = String(offer.price);
        opt.dataset.unit = offer.unit;
        groups[animal].appendChild(opt);
      });
    });
    select.appendChild(groups.beef);
    select.appendChild(groups.pork);
  }

  function currentOffer() {
    if (!select) return null;
    const opt = select.options[select.selectedIndex];
    if (!opt || !opt.value) return null;
    return {
      menu: opt.dataset.menu,
      name: opt.dataset.name,
      size: opt.dataset.size,
      price: Number(opt.dataset.price),
      unit: opt.dataset.unit,
    };
  }

  function fulfil() {
    const radio = document.querySelector('input[name="fulfil"]:checked');
    if (!radio) return { label: "마장동 스토어 픽업", fee: 0 };
    const fee = Number(radio.dataset.fee || 0);
    const freeOver = Number(radio.dataset.freeOver || 0);
    return { label: radio.value, fee: fee, freeOver: freeOver };
  }

  function qtyValue() {
    const v = parseFloat(qtyInput && qtyInput.value);
    return isFinite(v) && v > 0 ? v : 0;
  }

  function qtyLabel(offer, qty) {
    if (!offer) return "-";
    const n = Number.isInteger(qty) ? qty : qty.toFixed(1);
    return n + (offer.unit || "팩");
  }

  function calc() {
    const offer = currentOffer();
    const sub = offer ? Math.round(offer.price * qtyValue()) : 0;
    const f = fulfil();
    const freeShipping = f.freeOver > 0 && sub >= f.freeOver;
    const fee = f.fee && !freeShipping ? f.fee : 0;
    return { offer: offer, qty: qtyValue(), sub: sub, fee: fee, feeLabel: f.label, freeShipping: freeShipping, total: sub + fee };
  }

  function dateLabel(v) {
    if (!v) return "가능한 빨리";
    const p = v.split("-");
    return p[0] + ". " + p[1] + ". " + p[2] + ".";
  }

  function stamp() {
    const d = new Date();
    return d.getFullYear() + ". " + pad2(d.getMonth() + 1) + ". " + pad2(d.getDate()) + ". " + pad2(d.getHours()) + ":" + pad2(d.getMinutes());
  }

  function draftText(pv) {
    const c = pv || pointsView();
    if (!c.offer) return "[클레시스 × 부흥 2008] 주문 문의 — 품목을 아직 고르지 않았습니다.";
    const lines = [
      "[클레시스 × 부흥 2008] 주문 문의",
      "· 품목 : " + c.offer.name + " (" + c.offer.size + ")",
      "· 수량 : " + qtyLabel(c.offer, c.qty),
      "· 예상 금액 : " + won(c.payable) + " (" + c.feeLabel + ")",
    ];
    if (c.loggedIn && c.used > 0) lines.push("· 사용 포인트 : " + wonP(c.used) + " (적립 예정 " + wonP(c.earn) + ")");
    if (dateInput && dateInput.value) lines.push("· 희망 수령일 : " + dateLabel(dateInput.value));
    return lines.join("\n");
  }

  function fullOrderText(pv) {
    const c = pv || pointsView();
    const lines = [
      "[클레시스 × 부흥 2008 주문서]",
      "· 품목 : " + c.offer.name + " (" + c.offer.size + ")",
      "· 수량 : " + qtyLabel(c.offer, c.qty),
      "· 상품 금액 : " + won(c.sub),
      "· 배송비 : " + (c.fee ? won(c.fee) : (c.freeShipping ? "무료 (5만원 이상)" : "0원")) + " · " + c.feeLabel,
      "· 예상 합계 : " + won(c.total),
    ];
    if (c.loggedIn) {
      lines.push("· 사용 포인트 : " + (c.used > 0 ? "−" + wonP(c.used) : "0P"));
      lines.push("· 최종 결제 예정 : " + won(c.payable));
      lines.push("· 적립 예정 : " + wonP(c.earn) + " (" + c.rate + "%)");
      lines.push("· 결제 후 예상 잔액 : " + wonP(Math.max(0, c.balance - c.used + c.earn)));
    } else {
      lines.push("· 최종 결제 예정 : " + won(c.payable));
    }
    lines.push("· 희망 수령일 : " + dateLabel(dateInput && dateInput.value));
    lines.push("· 성함 : " + (nameInput.value.trim() || "-"));
    lines.push("· 연락처 : " + (phoneInput.value.trim() || "-"));
    if (memoInput && memoInput.value.trim()) lines.push("· 요청사항 : " + memoInput.value.trim());
    lines.push("· 작성 : " + stamp());
    lines.push("※ 표시 금액은 예시 가격 기준이며, 실제 금액은 매장에서 시세·손질 후 확정됩니다.");
    return lines.join("\n");
  }

  function smsHref(text) {
    return "sms:" + STORE.phone.replace(/[^0-9]/g, "") + "?body=" + encodeURIComponent(text);
  }

  function recalc() {
    const c = pointsView();
    if (c.offer) {
      sumItem.textContent = c.offer.name + " · " + c.offer.size;
      sumQty.textContent = qtyLabel(c.offer, c.qty);
      sumSub.textContent = won(c.sub);
      sumFee.textContent = c.fee ? won(c.fee) : (c.freeShipping ? "무료" : "0원");
      sumTotal.textContent = won(c.payable);
    } else {
      sumItem.textContent = "-";
      sumQty.textContent = "-";
      sumSub.textContent = "0원";
      sumFee.textContent = "0원";
      sumTotal.textContent = "0원";
    }
    syncPointsBox(c);
    if (summarySms) summarySms.href = smsHref(draftText(c));
  }

  function setQtyMode(offer) {
    if (!qtyInput || !offer) return;
    const isKg = offer.unit === "kg";
    qtyInput.step = isKg ? "0.5" : "1";
    qtyInput.min = isKg ? "0.5" : "1";
    if (qtyHint) qtyHint.textContent = "(" + (offer.unit || "팩") + ")";
    const v = parseFloat(qtyInput.value);
    if (!isFinite(v) || v < Number(qtyInput.min)) qtyInput.value = qtyInput.min;
    recalc();
  }

  if (select) {
    select.addEventListener("change", function () {
      const opt = select.options[select.selectedIndex];
      if (opt && opt.value) {
        const unit = opt.dataset.unit;
        qtyInput.value = unit === "kg" ? "1" : "1";
      }
      setQtyMode(currentOffer());
      orderMsg.textContent = "";
      orderMsg.classList.remove("is-error");
    });
  }
  if (qtyInput) {
    qtyInput.addEventListener("input", recalc);
    qtyInput.addEventListener("change", recalc);
  }
  document.querySelectorAll(".qty__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const step = parseFloat(btn.getAttribute("data-step")) || 1;
      const min = parseFloat(qtyInput.min) || 0.5;
      const v = (parseFloat(qtyInput.value) || min) + step;
      qtyInput.value = String(Math.max(min, Math.round(v * 10) / 10));
      recalc();
    });
  });
  document.querySelectorAll('input[name="fulfil"]').forEach(function (r) {
    r.addEventListener("change", recalc);
  });
  if (ptsInput) {
    ptsInput.addEventListener("input", function () {
      const pv = pointsView();
      if (pv.want > pv.maxUse) ptsInput.value = String(pv.maxUse);
      recalc();
    });
    ptsInput.addEventListener("change", recalc);
  }
  if (ptsAll) {
    ptsAll.addEventListener("click", function () {
      if (!ptsInput) return;
      ptsInput.value = String(pointsView().maxUse);
      recalc();
    });
  }
  [dateInput, nameInput, phoneInput, memoInput].forEach(function (el) {
    if (el) el.addEventListener("input", recalc);
  });

  if (dateInput) {
    const t = new Date();
    dateInput.min = t.getFullYear() + "-" + pad2(t.getMonth() + 1) + "-" + pad2(t.getDate());
  }
  recalc();

  /* 7-2. 메뉴 카드 → 주문서로 담기 (주문 탭으로 즉시 전환) */
  document.querySelectorAll("[data-order-item]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const menuId = btn.getAttribute("data-order-item");
      go("order");
      const target = Array.prototype.slice.call(select.options).find(function (o) { return o.value.indexOf(menuId + "::") === 0; });
      if (target) {
        select.value = target.value;
        setQtyMode(currentOffer());
        select.dispatchEvent(new Event("change"));
      }
      window.setTimeout(function () { if (select) select.focus({ preventScroll: true }); }, 280);
    });
  });

  /* 7-3. 제출 → 주문서 요약 */
  function markError(el) {
    if (!el) return;
    el.style.borderColor = "rgba(224, 139, 116, 0.8)";
    el.addEventListener("input", function () { el.style.borderColor = ""; }, { once: true });
  }

  function submitOrder(e) {
    e.preventDefault();
    orderMsg.classList.remove("is-error");
    const offer = currentOffer();
    if (!offer) {
      orderMsg.textContent = "품목을 선택해 주세요.";
      orderMsg.classList.add("is-error");
      markError(select);
      select.focus();
      return;
    }
    if (!(qtyValue() > 0)) {
      orderMsg.textContent = "수량을 확인해 주세요.";
      orderMsg.classList.add("is-error");
      markError(qtyInput);
      qtyInput.focus();
      return;
    }
    if (!nameInput.value.trim()) {
      orderMsg.textContent = "성함을 적어 주세요.";
      orderMsg.classList.add("is-error");
      markError(nameInput);
      nameInput.focus();
      return;
    }
    const digits = phoneInput.value.replace(/[^0-9]/g, "");
    if (digits.length < 8) {
      orderMsg.textContent = "연락처를 정확히 적어 주세요. (예: 010-0000-0000)";
      orderMsg.classList.add("is-error");
      markError(phoneInput);
      phoneInput.focus();
      return;
    }

    orderMsg.textContent = "";
    const pv = pointsView();
    const text = fullOrderText(pv);
    resultPre.textContent = text;
    resultSms.href = smsHref(text);
    resultBox.hidden = false;
    if (pv.loggedIn) {
      commitPoints(pv);
      if (ptsInput) ptsInput.value = "0";
      renderMember();
      recalc();
      const bits = [];
      if (pv.used > 0) bits.push("포인트 " + wonP(pv.used) + " 사용");
      if (pv.earn > 0) bits.push(wonP(pv.earn) + " 적립");
      if (bits.length) toast(bits.join(" · "));
    }
    resultBox.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(function () { resultBox.focus({ preventScroll: true }); }, 500);
    copyText(text, true);
  }

  function legacyCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text, silent) {
    function done(ok) {
      if (silent && !ok) return;
      if (copyBtn) copyBtn.textContent = ok ? "복사되었습니다 ✓" : "복사가 안 되면 내용을 직접 선택해 주세요";
      window.setTimeout(function () { if (copyBtn) copyBtn.textContent = "주문서 복사"; }, 2600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(legacyCopy(text)); });
    } else {
      done(legacyCopy(text));
    }
  }

  if (form) form.addEventListener("submit", submitOrder);

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      copyText(resultPre.textContent || "", false);
    });
  }
  if (editBtn) {
    editBtn.addEventListener("click", function () {
      resultBox.hidden = true;
      if (form) form.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* 8. 후기 (브라우저 저장 미리보기) -------------------------------- */
  const REVIEW_KEY = "klesis_buheung_reviews_v1";
  const reviewForm = document.getElementById("review-form");
  const reviewMsg = document.getElementById("review-msg");
  const reviewName = document.getElementById("review-name");
  const reviewText = document.getElementById("review-text");
  const myReviews = document.getElementById("my-reviews");
  const myGrid = document.getElementById("my-review-grid");
  const myCount = document.getElementById("my-review-count");

  function loadReviews() {
    try {
      const raw = localStorage.getItem(REVIEW_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (err) { return []; }
  }

  function saveReviews(list) {
    try { localStorage.setItem(REVIEW_KEY, JSON.stringify(list)); } catch (err) { /* 저장 불가 시 무시 */ }
  }

  function stars(n) {
    const full = "★".repeat(Math.max(0, Math.min(5, n)));
    const empty = "★".repeat(5 - Math.max(0, Math.min(5, n)));
    const p = document.createElement("p");
    p.className = "review-card__stars";
    p.setAttribute("aria-label", n + "점");
    p.textContent = full;
    if (empty) {
      const i = document.createElement("i");
      i.textContent = empty;
      p.appendChild(i);
    }
    return p;
  }

  function renderReviews() {
    if (!myGrid) return;
    const list = loadReviews();
    myGrid.textContent = "";
    list.forEach(function (item) {
      const card = document.createElement("article");
      card.className = "review-card";

      const top = document.createElement("div");
      top.className = "review-card__top";
      top.appendChild(stars(Number(item.rating) || 5));
      const badge = document.createElement("span");
      badge.className = "review-card__badge";
      badge.textContent = "내 후기";
      top.appendChild(badge);

      const text = document.createElement("p");
      text.className = "review-card__text";
      text.textContent = item.text;

      const meta = document.createElement("div");
      meta.className = "review-card__meta";
      const who = document.createElement("span");
      who.textContent = item.name + " · " + (item.date || "");
      const del = document.createElement("button");
      del.type = "button";
      del.className = "review-card__del";
      del.textContent = "삭제";
      del.setAttribute("aria-label", item.name + " 후기 삭제");
      del.addEventListener("click", function () {
        saveReviews(loadReviews().filter(function (r) { return r.id !== item.id; }));
        renderReviews();
        if (reviewMsg) {
          reviewMsg.classList.remove("is-error");
          reviewMsg.textContent = "후기를 삭제했습니다.";
        }
      });
      meta.appendChild(who);
      meta.appendChild(del);

      card.appendChild(top);
      card.appendChild(text);
      card.appendChild(meta);
      myGrid.appendChild(card);
    });

    if (myReviews) myReviews.hidden = list.length === 0;
    if (myCount) myCount.textContent = list.length ? "(" + list.length + "개)" : "";
  }

  if (reviewForm) {
    reviewForm.addEventListener("submit", function (e) {
      e.preventDefault();
      reviewMsg.classList.remove("is-error");
      const checked = reviewForm.querySelector('input[name="rating"]:checked');
      if (!checked) {
        reviewMsg.textContent = "별점을 선택해 주세요.";
        reviewMsg.classList.add("is-error");
        return;
      }
      if (!reviewName.value.trim()) {
        reviewMsg.textContent = "이름 또는 닉네임을 적어 주세요.";
        reviewMsg.classList.add("is-error");
        markError(reviewName);
        reviewName.focus();
        return;
      }
      if (reviewText.value.trim().length < 5) {
        reviewMsg.textContent = "후기를 5자 이상 적어 주세요.";
        reviewMsg.classList.add("is-error");
        markError(reviewText);
        reviewText.focus();
        return;
      }
      const d = new Date();
      const list = loadReviews();
      list.unshift({
        id: String(Date.now()),
        rating: Number(checked.value),
        name: reviewName.value.trim().slice(0, 20),
        text: reviewText.value.trim().slice(0, 300),
        date: d.getFullYear() + ". " + pad2(d.getMonth() + 1) + ". " + pad2(d.getDate()) + ".",
      });
      saveReviews(list.slice(0, 20));
      renderReviews();
      reviewForm.reset();
      const acc = currentAccount();
      if (acc) {
        addPointEntry(acc, "review", "후기 작성 적립", REVIEW_POINT);
        persistAccounts();
        renderMember();
        recalc();
        reviewMsg.textContent = "후기를 남겼습니다. 체험 포인트 +500P가 적립되었습니다. (이 브라우저에만 저장)";
        toast("후기 작성 +500P 적립되었습니다.");
      } else {
        reviewMsg.textContent = "후기를 남겼습니다. 로그인하면 후기 작성 500P가 적립됩니다. (이 브라우저에만 저장)";
      }
    });
  }

  renderReviews();
  renderMember();
  recalc();
})();
