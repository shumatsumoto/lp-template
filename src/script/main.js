import "../scss/style.scss";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ========================================
// To Top ボタン
// ========================================
const totop = document.querySelector(".totop");
if (totop) {
  window.addEventListener("scroll", () => {
    totop.classList.toggle("is-visible", window.scrollY > 300);
  });

  totop.addEventListener("click", (e) => {
    e.preventDefault();
    gsap.to(window, { scrollTo: 0, duration: 0.6, ease: "power2.out" });
  });
}

// ========================================
// ページ内リンク スムーススクロール
// ========================================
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

// ========================================
// スケール調整ユーティリティ（タブレット対応）
// 固定幅デザインの要素をタブレット幅に合わせて zoom で縮小する
// ========================================
function scaleElement(el, designWidth) {
  if (!el) return;
  if (window.innerWidth < 768 || window.innerWidth >= designWidth) {
    el.style.zoom = "";
    return;
  }
  el.style.zoom = window.innerWidth / designWidth;
}

// 使用例:
// const fvInner = document.querySelector(".fv__inner");
// window.addEventListener("resize", () => scaleElement(fvInner, 1206));
// scaleElement(fvInner, 1206);
