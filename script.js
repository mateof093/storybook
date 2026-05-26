const pages = Array.from(document.querySelectorAll(".page"));
const currentPageLabel = document.querySelector("[data-current-page]");
const previousButton = document.querySelector("[data-action='prev']");
const nextButton = document.querySelector("[data-action='next']");

let currentPage = 0;

function showPage(index) {
  currentPage = Math.max(0, Math.min(index, pages.length - 1));

  pages.forEach((page, pageIndex) => {
    page.classList.toggle("is-active", pageIndex === currentPage);
  });

  currentPageLabel.textContent = String(currentPage + 1);
  previousButton.disabled = currentPage === 0;
  nextButton.disabled = currentPage === pages.length - 1;
}

previousButton.addEventListener("click", () => showPage(currentPage - 1));
nextButton.addEventListener("click", () => showPage(currentPage + 1));

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    showPage(currentPage - 1);
  }

  if (event.key === "ArrowRight") {
    showPage(currentPage + 1);
  }
});

showPage(0);
