import "../scss/style.scss";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import Swiper from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// GSAP プラグインの登録
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ========================================
// FV アニメーション
// ========================================
const fvTl = gsap.timeline({ defaults: { ease: "expo.out" } });

// チラつき防止: 初期状態をsetで固定し、toで動かす
gsap.set(".fv__circle--large, .fv__circle--middle", {
  scale: 0,
  transformOrigin: "50% 50%",
  backgroundColor: "#7a9090",
});
gsap.set(".fv__circle--small", {
  scale: 0,
  transformOrigin: "50% 50%",
  backgroundColor: "#7a9090",
});
gsap.set(
  ".fv__circle--deco1, .fv__circle--deco2, .fv__circle--deco3, .fv__circle--deco4",
  { scale: 0, transformOrigin: "50% 50%", backgroundColor: "#7a9090" },
);
gsap.set(".fv__catch", { opacity: 0, x: -40 });
gsap.set(".fv__image--large img", {
  scale: 0,
  rotation: -18,
  filter: "blur(12px)",
  transformOrigin: "50% 50%",
});
gsap.set(".fv__image--middle img", {
  scale: 0,
  rotation: 14,
  filter: "blur(12px)",
  transformOrigin: "50% 50%",
});
gsap.set(".fv__image--small img", {
  scale: 0,
  rotation: -12,
  filter: "blur(12px)",
  transformOrigin: "50% 50%",
});

// Bパターン初期状態（非表示）
gsap.set(".fv__circle--b-large, .fv__circle--b-middle", {
  scale: 0,
  transformOrigin: "50% 50%",
  backgroundColor: "#7a9090",
});
gsap.set(".fv__circle--b-small", {
  scale: 0,
  transformOrigin: "50% 50%",
  backgroundColor: "#7a9090",
});
gsap.set(
  ".fv__circle--b-deco1, .fv__circle--b-deco2, .fv__circle--b-deco3, .fv__circle--b-deco4",
  { scale: 0, transformOrigin: "50% 50%", backgroundColor: "#7a9090" },
);
gsap.set(
  ".fv__image--b-large img, .fv__image--b-middle img, .fv__image--b-small img",
  { scale: 0, transformOrigin: "50% 50%" },
);

// ========================================
// A/B フロートアニメーション
// ========================================
const PATTERN_HOLD = 7; // 各パターンの表示秒数
const SWITCH_DUR = 0.55;

const isSp = () => window.innerWidth < 768;

function startFloatA() {
  const sp = isSp();
  gsap.to(".fv__circle--large", {
    y: sp ? -15 : -30,
    duration: 2.6,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
  gsap.to(".fv__circle--middle", {
    y: sp ? 12 : 24,
    duration: 2.3,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 0.7,
  });
  gsap.to(".fv__circle--small", {
    y: sp ? -11 : -22,
    duration: 2.0,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 1.2,
  });
}

function startFloatB() {
  const sp = isSp();
  gsap.to(".fv__circle--b-large", {
    y: sp ? -14 : -28,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
  gsap.to(".fv__circle--b-middle", {
    y: sp ? 11 : 22,
    duration: 2.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 0.5,
  });
  gsap.to(".fv__circle--b-small", {
    y: sp ? -10 : -20,
    duration: 2.1,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 1.0,
  });
}

function startFloatDecoA() {
  const sp = isSp();
  gsap.to(".fv__circle--deco1", {
    y: sp ? -13 : -26,
    x: sp ? 6 : 12,
    duration: 2.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 0.2,
  });
  gsap.to(".fv__circle--deco2", {
    y: sp ? 12 : 24,
    x: sp ? -7 : -14,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 1.0,
  });
  gsap.to(".fv__circle--deco3", {
    y: sp ? -11 : -22,
    x: sp ? 8 : 16,
    duration: 2.1,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 0.5,
  });
  gsap.to(".fv__circle--deco4", {
    y: sp ? 14 : 28,
    x: sp ? -6 : -12,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 1.5,
  });
}

function startFloatDecoB() {
  const sp = isSp();
  gsap.to(".fv__circle--b-deco1", {
    y: sp ? -10 : -20,
    x: sp ? -5 : -10,
    duration: 2.6,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 0.3,
  });
  gsap.to(".fv__circle--b-deco2", {
    y: sp ? 9 : 18,
    x: sp ? 6 : 12,
    duration: 2.9,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 0.8,
  });
  gsap.to(".fv__circle--b-deco3", {
    y: sp ? -12 : -24,
    x: sp ? -7 : -14,
    duration: 2.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 0.4,
  });
  gsap.to(".fv__circle--b-deco4", {
    y: sp ? 11 : 22,
    x: sp ? 5 : 10,
    duration: 2.7,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: 1.3,
  });
}

function switchToB() {
  gsap.killTweensOf(
    ".fv__circle--large, .fv__circle--middle, .fv__circle--small",
  );
  gsap.killTweensOf(
    ".fv__circle--deco1, .fv__circle--deco2, .fv__circle--deco3, .fv__circle--deco4",
  );
  gsap.set(".fv__circle--b-large, .fv__circle--b-middle", {
    y: 0,
    backgroundColor: "#7a9090",
  });
  gsap.set(".fv__circle--b-small", { y: 0, backgroundColor: "#7a9090" });
  gsap.set(
    ".fv__circle--b-deco1, .fv__circle--b-deco2, .fv__circle--b-deco3, .fv__circle--b-deco4",
    { y: 0, x: 0, backgroundColor: "#7a9090" },
  );

  const tl = gsap.timeline();
  tl
    // A アウト（画像 + デコ）
    .to(
      ".fv__circle--large, .fv__image--large img",
      {
        scale: 0,
        duration: SWITCH_DUR,
        ease: "power2.in",
        transformOrigin: "50% 50%",
      },
      0,
    )
    .to(
      ".fv__circle--middle, .fv__image--middle img",
      {
        scale: 0,
        duration: SWITCH_DUR,
        ease: "power2.in",
        transformOrigin: "50% 50%",
      },
      0.08,
    )
    .to(
      ".fv__circle--small, .fv__image--small img",
      {
        scale: 0,
        duration: SWITCH_DUR,
        ease: "power2.in",
        transformOrigin: "50% 50%",
      },
      0.16,
    )
    .to(
      ".fv__circle--deco1, .fv__circle--deco2, .fv__circle--deco3, .fv__circle--deco4",
      {
        scale: 0,
        duration: SWITCH_DUR,
        ease: "power2.in",
        transformOrigin: "50% 50%",
        stagger: 0.05,
      },
      0,
    )
    // B イン（画像 + デコ）
    .to(
      ".fv__circle--b-large",
      { scale: 1, backgroundColor: "#ebefec", duration: 1.1, ease: "expo.out" },
      0.65,
    )
    .to(
      ".fv__image--b-large img",
      { scale: 1, duration: 0.9, ease: "expo.out" },
      0.95,
    )
    .to(
      ".fv__circle--b-middle",
      { scale: 1, backgroundColor: "#ebefec", duration: 1.1, ease: "expo.out" },
      0.83,
    )
    .to(
      ".fv__image--b-middle img",
      { scale: 1, duration: 0.9, ease: "expo.out" },
      1.13,
    )
    .to(
      ".fv__circle--b-small",
      { scale: 1, backgroundColor: "#ced7d7", duration: 1.1, ease: "expo.out" },
      0.99,
    )
    .to(
      ".fv__image--b-small img",
      { scale: 1, duration: 0.9, ease: "expo.out" },
      1.29,
    )
    .to(
      ".fv__circle--b-deco1",
      { scale: 1, backgroundColor: "#ced7d7", duration: 0.7, ease: "expo.out" },
      0.75,
    )
    .to(
      ".fv__circle--b-deco2",
      { scale: 1, backgroundColor: "#ebefec", duration: 0.7, ease: "expo.out" },
      0.85,
    )
    .to(
      ".fv__circle--b-deco3",
      { scale: 1, backgroundColor: "#ced7d7", duration: 0.7, ease: "expo.out" },
      0.95,
    )
    .to(
      ".fv__circle--b-deco4",
      { scale: 1, backgroundColor: "#ebefec", duration: 0.7, ease: "expo.out" },
      1.05,
    )
    .eventCallback("onComplete", () => {
      startFloatB();
      startFloatDecoB();
      gsap.delayedCall(PATTERN_HOLD, switchToA);
    });
}

function switchToA() {
  gsap.killTweensOf(
    ".fv__circle--b-large, .fv__circle--b-middle, .fv__circle--b-small",
  );
  gsap.killTweensOf(
    ".fv__circle--b-deco1, .fv__circle--b-deco2, .fv__circle--b-deco3, .fv__circle--b-deco4",
  );
  gsap.set(".fv__circle--large, .fv__circle--middle", {
    y: 0,
    backgroundColor: "#7a9090",
  });
  gsap.set(".fv__circle--small", { y: 0, backgroundColor: "#7a9090" });
  gsap.set(
    ".fv__circle--deco1, .fv__circle--deco2, .fv__circle--deco3, .fv__circle--deco4",
    { y: 0, x: 0, backgroundColor: "#7a9090" },
  );
  gsap.set(
    ".fv__circle--b-deco1, .fv__circle--b-deco2, .fv__circle--b-deco3, .fv__circle--b-deco4",
    { backgroundColor: "#7a9090" },
  );

  const tl = gsap.timeline();
  tl
    // B アウト（画像 + デコ）
    .to(
      ".fv__circle--b-large, .fv__image--b-large img",
      {
        scale: 0,
        duration: SWITCH_DUR,
        ease: "power2.in",
        transformOrigin: "50% 50%",
      },
      0,
    )
    .to(
      ".fv__circle--b-middle, .fv__image--b-middle img",
      {
        scale: 0,
        duration: SWITCH_DUR,
        ease: "power2.in",
        transformOrigin: "50% 50%",
      },
      0.08,
    )
    .to(
      ".fv__circle--b-small, .fv__image--b-small img",
      {
        scale: 0,
        duration: SWITCH_DUR,
        ease: "power2.in",
        transformOrigin: "50% 50%",
      },
      0.16,
    )
    .to(
      ".fv__circle--b-deco1, .fv__circle--b-deco2, .fv__circle--b-deco3, .fv__circle--b-deco4",
      {
        scale: 0,
        duration: SWITCH_DUR,
        ease: "power2.in",
        transformOrigin: "50% 50%",
        stagger: 0.05,
      },
      0,
    )
    // A イン（画像 + デコ）
    .to(
      ".fv__circle--large",
      { scale: 1, backgroundColor: "#ebefec", duration: 1.1, ease: "expo.out" },
      0.65,
    )
    .to(
      ".fv__image--large img",
      { scale: 1, duration: 0.9, ease: "expo.out" },
      0.95,
    )
    .to(
      ".fv__circle--middle",
      { scale: 1, backgroundColor: "#ebefec", duration: 1.1, ease: "expo.out" },
      0.83,
    )
    .to(
      ".fv__image--middle img",
      { scale: 1, duration: 0.9, ease: "expo.out" },
      1.13,
    )
    .to(
      ".fv__circle--small",
      { scale: 1, backgroundColor: "#ced7d7", duration: 1.1, ease: "expo.out" },
      0.99,
    )
    .to(
      ".fv__image--small img",
      { scale: 1, duration: 0.9, ease: "expo.out" },
      1.29,
    )
    .to(
      ".fv__circle--deco1",
      { scale: 1, backgroundColor: "#ebefec", duration: 0.7, ease: "expo.out" },
      0.75,
    )
    .to(
      ".fv__circle--deco2",
      { scale: 1, backgroundColor: "#ced7d7", duration: 0.7, ease: "expo.out" },
      0.85,
    )
    .to(
      ".fv__circle--deco3",
      { scale: 1, backgroundColor: "#ebefec", duration: 0.7, ease: "expo.out" },
      0.95,
    )
    .to(
      ".fv__circle--deco4",
      { scale: 1, backgroundColor: "#ced7d7", duration: 0.7, ease: "expo.out" },
      1.05,
    )
    .eventCallback("onComplete", () => {
      startFloatA();
      startFloatDecoA();
      gsap.delayedCall(PATTERN_HOLD, switchToB);
    });
}

// circle → 画像 の順で、グループごとに若干ずらして登場
fvTl
  .to(
    ".fv__circle--large",
    { scale: 1, backgroundColor: "#ebefec", duration: 1.1 },
    0,
  )
  .to(
    ".fv__image--large img",
    { scale: 1, rotation: 0, filter: "blur(0px)", duration: 0.9 },
    0.3,
  )
  .to(
    ".fv__circle--middle",
    { scale: 1, backgroundColor: "#ebefec", duration: 1.1 },
    0.18,
  )
  .to(
    ".fv__image--middle img",
    { scale: 1, rotation: 0, filter: "blur(0px)", duration: 0.9 },
    0.48,
  )
  .to(
    ".fv__circle--small",
    { scale: 1, backgroundColor: "#ced7d7", duration: 1.1 },
    0.34,
  )
  .to(
    ".fv__image--small img",
    { scale: 1, rotation: 0, filter: "blur(0px)", duration: 0.9 },
    0.64,
  )
  .to(
    ".fv__circle--deco1",
    { scale: 1, backgroundColor: "#ebefec", duration: 0.7 },
    0.55,
  )
  .to(
    ".fv__circle--deco2",
    { scale: 1, backgroundColor: "#ced7d7", duration: 0.7 },
    0.65,
  )
  .to(
    ".fv__circle--deco3",
    { scale: 1, backgroundColor: "#ebefec", duration: 0.7 },
    0.75,
  )
  .to(
    ".fv__circle--deco4",
    { scale: 1, backgroundColor: "#ced7d7", duration: 0.7 },
    0.85,
  )
  .to(
    ".fv__catch",
    { opacity: 1, x: 0, duration: 1.0, ease: "power2.out" },
    0.8,
  )
  .eventCallback("onComplete", () => {
    startFloatA();
    startFloatDecoA();

    gsap.delayedCall(PATTERN_HOLD, switchToB);
  });

// ========================================
// Vision アニメーション（ScrollTrigger）
// ========================================
const visionTl = gsap.timeline({
  defaults: { ease: "expo.out" },
  scrollTrigger: {
    trigger: ".vision",
    start: "top 70%",
    onEnter: () => {
      document
        .querySelector(".vision .section__inner")
        .classList.add("is-visible");
    },
    onLeaveBack: () => {
      document
        .querySelector(".vision .section__inner")
        .classList.remove("is-visible");
    },
  },
});

visionTl
  .from(
    ".vision__circle--middle",
    { scale: 0, duration: 1.1, transformOrigin: "50% 50%" },
    0,
  )
  .from(
    ".vision__image--middle img",
    {
      scale: 0,
      filter: "blur(12px)",
      duration: 0.9,
      transformOrigin: "50% 50%",
    },
    0.3,
  )
  .from(
    ".vision__circle--small",
    { scale: 0, duration: 1.1, transformOrigin: "50% 50%" },
    0.18,
  )
  .from(
    ".vision__image--small img",
    {
      scale: 0,
      filter: "blur(12px)",
      duration: 0.9,
      transformOrigin: "50% 50%",
    },
    0.48,
  )
  .eventCallback("onComplete", () => {
    gsap.to(".vision__circle--middle", {
      y: -24,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    gsap.to(".vision__circle--small", {
      y: 20,
      duration: 2.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 0.6,
    });
  });

// ========================================
// Service カード画像 スケールアニメーション
// ========================================
gsap.from(".service-card__image img", {
  scale: 0,
  duration: 0.8,
  ease: "expo.out",
  transformOrigin: "50% 50%",
  stagger: 0.15,
  scrollTrigger: {
    trigger: ".service",
    start: isSp() ? "top 120%" : "top 65%",
  },
});

// ========================================
// Service Swiper エリア フェードイン
// ========================================
gsap.set(".swiper-label, .service-swiper", { opacity: 0, y: 20 });

ScrollTrigger.create({
  trigger: ".swiper-label",
  start: "top 85%",
  once: true,
  onEnter: () => {
    gsap.to(".swiper-label, .service-swiper", {
      opacity: 1,
      y: 0,
      duration: 1.0,
      ease: "power2.out",
      stagger: 0.3,
    });
  },
});

// ========================================
// About 画像 スケールアニメーション
// ========================================
ScrollTrigger.create({
  trigger: ".about__image",
  start: "top 75%",
  once: true,
  onEnter: () => {
    document.querySelector(".about__image").classList.add("is-visible");
  },
});

// ========================================
// Contact ボックス 背景色アニメーション
// ========================================
ScrollTrigger.create({
  trigger: ".contact",
  start: "top 70%",
  once: true,
  onEnter: () => {
    document.querySelector(".contact__box").classList.add("is-visible");
  },
});

// ========================================
// Service 左右の丸 スケールアニメーション
// ========================================
ScrollTrigger.create({
  trigger: ".service",
  start: "top 65%",
  once: true,
  onEnter: () => {
    document.querySelectorAll(".service-swiper").forEach((el) => {
      el.classList.add("is-visible");
    });
  },
});

// ========================================
// テキスト出現アニメーション（下から）
// ========================================
const textRevealEls = document.querySelectorAll(".section__title");

textRevealEls.forEach((el) => {
  const wrapper = document.createElement("div");
  wrapper.style.cssText = "overflow:hidden;";
  el.parentNode.insertBefore(wrapper, el);
  wrapper.appendChild(el);

  gsap.from(el, {
    y: 50,
    opacity: 0,
    duration: 0.9,
    ease: "power2.out",
    scrollTrigger: {
      trigger: wrapper,
      start: "top 88%",
    },
  });
});

// ========================================
// テキスト フェードアニメーション（スクロール）
// ========================================
[
  { selector: ".vision__text p", triggerEl: ".vision__text" },
  { selector: ".service__text p", triggerEl: ".service__text" },
  { selector: ".about__text p", triggerEl: ".about__text" },
  { selector: ".contact__text", triggerEl: ".contact__text" },
].forEach(({ selector, triggerEl }) => {
  const els = document.querySelectorAll(selector);
  if (!els.length) return;
  gsap.from(els, {
    opacity: 0,
    y: 16,
    duration: 0.75,
    ease: "power2.out",
    stagger: 0.12,
    scrollTrigger: {
      trigger: triggerEl,
      start: "top 82%",
    },
  });
});

// ========================================
// About マップ SP ズーム調整
// ========================================
const mapIframe = document.querySelector(".about__map iframe");
if (mapIframe && window.matchMedia("(max-width: 767px)").matches) {
  mapIframe.src = mapIframe.src + "&z=16";
}

// About テーブル行 左からスライドイン
gsap.from(".about__table-row", {
  opacity: 0,
  x: -24,
  duration: 0.6,
  ease: "power2.out",
  stagger: 0.08,
  scrollTrigger: {
    trigger: ".about__table",
    start: "top 85%",
  },
});

// To Top ボタン
const totop = document.querySelector(".totop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    totop.classList.add("is-visible");
  } else {
    totop.classList.remove("is-visible");
  }
});

totop.addEventListener("click", (e) => {
  e.preventDefault();
  gsap.to(window, { scrollTo: 0, duration: 0.6, ease: "power2.out" });
});

// ページ内リンクのスムーススクロール
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const href = anchor.getAttribute("href");
    if (href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    gsap.to(window, { scrollTo: target, duration: 0.6, ease: "power2.out" });
  });
});

// Service Swiper（通常・ループなし）
const swiperEl = document.querySelector(
  ".service-swiper:not(.service-swiper--loop):not(.service-swiper--loop-no-dot)",
);
if (swiperEl) {
  new Swiper(swiperEl, {
    modules: [Navigation, Pagination],
    centeredSlides: true,
    loop: false,
    initialSlide: 1,
    navigation: {
      nextEl: swiperEl.querySelector(".swiper-button-next"),
      prevEl: swiperEl.querySelector(".swiper-button-prev"),
    },
    pagination: {
      el: swiperEl.querySelector(".swiper-pagination"),
      clickable: true,
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 0,
      },
      768: {
        slidesPerView: "auto",
        spaceBetween: 138,
      },
    },
  });
}

// Service Swiper（ループあり）
const swiperLoopEl = document.querySelector(
  ".service-swiper--loop:not(.service-swiper--loop-no-dot)",
);
if (swiperLoopEl) {
  new Swiper(swiperLoopEl, {
    modules: [Navigation, Pagination],
    centeredSlides: true,
    loop: true,
    initialSlide: 1,
    navigation: {
      nextEl: swiperLoopEl.querySelector(".swiper-button-next"),
      prevEl: swiperLoopEl.querySelector(".swiper-button-prev"),
    },
    pagination: {
      el: swiperLoopEl.querySelector(".swiper-pagination"),
      clickable: true,
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        spaceBetween: 0,
      },
      768: {
        slidesPerView: "auto",
        spaceBetween: 138,
      },
    },
  });
}

// ========================================
// FV スケール調整（タブレット）
// ========================================
const fvInner = document.querySelector(".fv__inner");
const FV_WIDTH = 1206;

function scaleFv() {
  if (!fvInner) return;
  if (window.innerWidth < 768 || window.innerWidth >= FV_WIDTH) {
    fvInner.style.zoom = "";
    return;
  }
  fvInner.style.zoom = window.innerWidth / FV_WIDTH;
}

window.addEventListener("resize", scaleFv);
scaleFv();

// ========================================
// Vision スケール調整（タブレット）
// ========================================
const visionInner = document.querySelector(".vision .section__inner");
const VISION_WIDTH = 1046;

function scaleVision() {
  if (!visionInner) return;
  if (window.innerWidth < 768 || window.innerWidth >= VISION_WIDTH) {
    visionInner.style.zoom = "";
    return;
  }
  visionInner.style.zoom = window.innerWidth / VISION_WIDTH;
}

window.addEventListener("resize", scaleVision);
scaleVision();

// ========================================
// PC スライダー スケール調整（1206px以下）
// ========================================
const pcSliderClip = document.querySelector(".service-swiper-clip");
const PC_SLIDER_WIDTH = 1206;

function scalePcSlider() {
  if (!pcSliderClip) return;
  if (window.innerWidth < 768) {
    pcSliderClip.style.zoom = "";
    return;
  }
  const availableWidth = pcSliderClip.parentElement.offsetWidth;
  if (availableWidth >= PC_SLIDER_WIDTH) {
    pcSliderClip.style.zoom = "";
  } else {
    pcSliderClip.style.zoom = availableWidth / PC_SLIDER_WIDTH;
  }
}

window.addEventListener("resize", scalePcSlider);
scalePcSlider();

// Service SP Swiper
const swiperSpWrapper = document.querySelector(".service-swiper-sp");
if (swiperSpWrapper) {
  new Swiper(swiperSpWrapper.querySelector(".service-swiper-sp__swiper"), {
    modules: [Navigation, Pagination],
    loop: true,
    slidesPerView: 1,
    initialSlide: 1,
    navigation: {
      prevEl: swiperSpWrapper.querySelector(".service-swiper-sp__prev"),
      nextEl: swiperSpWrapper.querySelector(".service-swiper-sp__next"),
    },
    pagination: {
      el: swiperSpWrapper.querySelector(".service-swiper-sp__pagination"),
      clickable: true,
    },
  });
}

// Service Swiper（ループあり・ドットなし）
const swiperLoopNoDotEl = document.querySelector(
  ".service-swiper--loop-no-dot",
);
new Swiper(swiperLoopNoDotEl, {
  modules: [Navigation],
  centeredSlides: true,
  loop: true,
  initialSlide: 1,
  navigation: {
    nextEl: swiperLoopNoDotEl.querySelector(".swiper-button-next"),
    prevEl: swiperLoopNoDotEl.querySelector(".swiper-button-prev"),
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 0,
    },
    768: {
      slidesPerView: "auto",
      spaceBetween: 138,
    },
  },
});
