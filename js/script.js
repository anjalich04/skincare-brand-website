/* GlowCare: UI helpers */

const backToTop = document.getElementById("backToTop");
const yearLabel = document.getElementById("year");

if (yearLabel) {
  yearLabel.textContent = new Date().getFullYear();
}

if (backToTop) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTop.style.display = "inline-flex";
    } else {
      backToTop.style.display = "none";
    }
  });

  backToTop.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
