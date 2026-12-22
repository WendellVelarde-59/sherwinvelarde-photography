document.getElementById("year").textContent = new Date().getFullYear();
fetch("data/works.json", { cache: "no-store" }).then(r => r.json()).then(({ works }) => {
  const box = document.createElement("dialog");
  box.className = "lb";
  box.innerHTML = '<img alt=""><button aria-label="Close">&times;</button>';
  document.body.append(box);
  box.onclick = () => box.close();
  const gal = document.querySelector(".gallery");
  works.slice().reverse().forEach(w => {
    const fig = document.createElement("figure"), img = new Image();
    img.loading = "lazy"; img.src = w.image; img.alt = w.title || "Photo";
    fig.append(img);
    fig.onclick = () => { box.querySelector("img").src = w.image; box.querySelector("img").alt = img.alt; box.showModal(); };
    gal.append(fig);
  });
}).catch(() => {});
