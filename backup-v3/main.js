(() => {
const $ = (s, r = document) => r.querySelector(s);
const FB = "https://www.facebook.com/profile.php?id=61554739978052";
$("#year").textContent = new Date().getFullYear();

// hero photo (optional)
const hero = new Image();
hero.onload = () => { const h = $(".hero-bg"); h.style.backgroundImage = `url(${hero.src})`; h.classList.add("on"); };
hero.src = "img/hero.jpg";

// sparkles
for (let i = 0; i < 16; i++) {
  const s = document.createElement("i");
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 4}s;animation-duration:${2 + Math.random() * 3}s`;
  $(".sparkles").append(s);
}

// cursor ring (mouse only)
if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
  const c = document.createElement("div"); c.className = "cursor"; document.body.append(c);
  addEventListener("pointermove", e => c.style.transform = `translate(${e.clientX}px,${e.clientY}px)`);
  document.addEventListener("pointerover", e => c.classList.toggle("big", !!e.target.closest("a,button,figure,summary,select,input")));
}

// theme toggle
try { if (localStorage.getItem("theme") === "warm") document.body.classList.add("warm"); } catch {}
$(".theme").onclick = () => {
  const warm = document.body.classList.toggle("warm");
  try { localStorage.setItem("theme", warm ? "warm" : "dark"); } catch {}
};

// fade in on scroll
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.remove("hide"); io.unobserve(e.target); } }));
  document.querySelectorAll("section").forEach(s => { s.classList.add("hide"); io.observe(s); });
}

// booking request
$("#booking").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Hi Sherwin! I would like to book: ${f.get("service")}. Preferred date: ${f.get("date") || "to be discussed"}. My name is ${f.get("name")}.`;
  window.open(FB, "_blank", "noopener");
  navigator.clipboard.writeText(msg).then(() => $("#bookstatus").textContent = "Message copied. Paste it in the chat.", () => $("#bookstatus").textContent = msg);
};

// gallery, filters, slideshow
fetch("data/works.json", { cache: "no-store" }).then(r => r.json()).then(({ works }) => {
  const items = works.slice().reverse();
  const gal = $(".gallery");
  let list = items, cur = 0;

  const lb = document.createElement("dialog");
  lb.className = "lb";
  lb.innerHTML = '<img alt=""><p></p><button class="x" aria-label="Close">&times;</button><button class="nav" aria-label="Previous">&lsaquo;</button><button class="nav r" aria-label="Next">&rsaquo;</button>';
  document.body.append(lb);
  const show = () => { const w = list[cur]; $("img", lb).src = w.image; $("img", lb).alt = w.title || "Photo"; $("p", lb).textContent = w.title || ""; };
  const step = d => { cur = (cur + d + list.length) % list.length; show(); };
  $(".x", lb).onclick = () => lb.close();
  $(".nav", lb).onclick = e => { e.stopPropagation(); step(-1); };
  $(".nav.r", lb).onclick = e => { e.stopPropagation(); step(1); };
  lb.onclick = e => { if (e.target === lb) lb.close(); };
  lb.onkeydown = e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); };
  let x0 = 0;
  lb.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
  lb.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); });

  const render = cat => {
    list = items.filter(w => cat === "All" || w.category === cat);
    gal.textContent = "";
    list.forEach((w, i) => {
      const fig = document.createElement("figure"), img = new Image(), cap = document.createElement("figcaption");
      img.loading = "lazy"; img.src = w.image; img.alt = w.title || "Photo";
      cap.textContent = [w.title, w.category].filter(Boolean).join(" · ");
      fig.tabIndex = 0;
      fig.onclick = () => { cur = i; show(); lb.showModal(); };
      fig.onkeydown = e => { if (e.key === "Enter") fig.click(); };
      fig.append(img, cap);
      gal.append(fig);
    });
  };
  const cats = [...new Set(items.map(w => w.category).filter(Boolean))];
  if (cats.length) {
    $(".filters").innerHTML = ["All", ...cats].map(c => `<button data-c="${c}">${c}</button>`).join("");
    $(".filters").onclick = e => {
      const c = e.target.dataset.c; if (!c) return;
      document.querySelectorAll(".filters button").forEach(b => b.classList.toggle("on", b === e.target));
      render(c);
    };
    $(".filters button").classList.add("on");
  }
  render("All");
}).catch(() => {});
})();
