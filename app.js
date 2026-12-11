/* KLESIS × BUHEUNG 2008 — teaser site script
   -------------------------------------------------------------
   공식 채널 주소가 생기면 아래 CHANNELS 의 url 만 채우면 됩니다.
   url 이 빈 채널은 "준비 중" 상태로 남고, 주소를 넣는 순간
   자동으로 바로가기 링크로 바뀝니다.
------------------------------------------------------------- */
const CHANNELS = {
  instagram: { url: "" },   // 예: "https://www.instagram.com/klesis_buheung"
  x: { url: "" },           // 예: "https://x.com/klesis_buheung"
  facebook: { url: "" },    // 예: "https://www.facebook.com/klesisbuheung"
  band: { url: "" },        // 예: "https://band.us/@klesisbuheung"
  smartstore: { url: "" },  // 예: "https://smartstore.naver.com/klesisbuheung"
};

(function () {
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

  /* 2. 등장 애니메이션 ---------------------------------------------- */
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

  /* 3. 헤더 스크롤 상태 --------------------------------------------- */
  const header = document.getElementById("header");
  let lastY = -1;
  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (y === lastY) return;
    lastY = y;
    header.classList.toggle("is-scrolled", y > 24);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
