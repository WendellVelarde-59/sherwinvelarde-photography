(() => {
const css = document.createElement("style");
css.textContent = `
.fx-bar{position:fixed;top:0;left:0;height:3px;width:100%;background:#d9b56d;transform-origin:0 0;transform:scaleX(0);z-index:99}
.gallery figure{overflow:hidden}
.gallery img{transition:transform .6s,filter .6s}
.gallery figure:hover img,.gallery figure:focus img{transform:scale(1.07)}
.gallery:hover figure:not(:hover) img{filter:grayscale(1) brightness(.65)}
article{transition:transform .2s,box-shadow .2s}
article:hover{box-shadow:0 20px 40px #0006}`;
document.head.append(css);

const bar = document.body.appendChild(Object.assign(document.createElement("div"), { className: "fx-bar" }));
addEventListener("scroll", () => bar.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)})`, { passive: true });

if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover)").matches) return;

document.querySelectorAll("article").forEach(c => {
  c.onpointermove = e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };
  c.onpointerleave = () => c.style.transform = "";
});
})();
