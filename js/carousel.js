(() => {
const { createElement: h, useState, useEffect } = React;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

function Carousel({ works }) {
  const [i, setI] = useState(0), [hold, setHold] = useState(false);
  const n = works.length, go = d => setI(v => (v + d + n) % n);
  useEffect(() => {
    if (hold || still) return;
    const t = setInterval(() => go(1), 3500);
    return () => clearInterval(t);
  }, [hold, i]);
  const btn = (label, d, mark) => h("button", { className: "cf-btn", "aria-label": label, onClick: () => go(d) }, mark);
  return h("div", { onPointerEnter: () => setHold(true), onPointerLeave: () => setHold(false), onTouchStart: e => e.currentTarget.dataset.x = e.touches[0].clientX, onTouchEnd: e => { const d = e.changedTouches[0].clientX - e.currentTarget.dataset.x; if (Math.abs(d) > 40) go(d < 0 ? 1 : -1); } },
    h("div", { className: "cf-stage" }, works.map((w, k) => {
      let o = (k - i + n) % n;
      if (o > n / 2) o -= n;
      const a = Math.abs(o);
      return h("img", { key: w.image, src: w.image, alt: w.title, onClick: () => setI(k), style: {
        transform: `translateX(calc(-50% + ${o * 55}%)) scale(${1 - a * .18}) rotateY(${-o * 28}deg)`,
        opacity: a > 2 ? 0 : 1 - a * .3, zIndex: 10 - a, pointerEvents: a > 2 ? "none" : "auto" } });
    })),
    h("div", { className: "cf-nav" }, btn("Previous photo", -1, "\u2039"), h("span", null, `${i + 1} / ${n}`), btn("Next photo", 1, "\u203a")));
}

const css = document.createElement("style");
css.textContent = `.cf-stage{position:relative;height:min(520px,90vw);perspective:1200px;overflow:hidden}
.cf-stage img{position:absolute;left:50%;top:3%;height:94%;width:min(380px,62vw);object-fit:cover;cursor:pointer;border:1px solid #d9b56d55;transition:transform .7s,opacity .7s}
.cf-nav{display:flex;justify-content:center;align-items:center;gap:24px;margin-top:20px}
.cf-btn{width:48px;height:48px;border-radius:50%;border:1px solid #d9b56d;background:none;color:#d9b56d;font-size:24px;cursor:pointer}
.cf-btn:hover{background:#d9b56d;color:#000}`;
document.head.append(css);

fetch("data/works.json").then(r => r.json()).then(({ works }) => {
  const at = document.querySelector("#portfolio");
  if (!at || !works.length) return;
  const sec = document.createElement("section");
  at.before(sec);
  ReactDOM.createRoot(sec).render(h(Carousel, { works }));
});
})();

