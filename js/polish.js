(() => {
const words = ["Portraits", "Events", "Products", "Moments, kept"];
const row = words.join("  \u2726  ") + "  \u2726  ";
document.querySelector(".strip").innerHTML = "<span>" + row.repeat(16) + "</span>";

document.body.insertAdjacentHTML("beforeend", '<div class="progress"></div><a href="#" class="totop" aria-label="Back to top">&uarr;</a>');
const bar = document.querySelector(".progress"), top = document.querySelector(".totop");
addEventListener("scroll", () => {
  bar.style.width = scrollY / (document.documentElement.scrollHeight - innerHeight) * 100 + "%";
  top.classList.toggle("on", scrollY > 600);
}, { passive: true });

const f = document.querySelector("footer");
if (f && !f.querySelector("a")) f.insertAdjacentHTML("beforeend", ' &middot; <a href="https://www.facebook.com/profile.php?id=61554739978052" target="_blank" rel="noopener">Facebook</a>');
})();
