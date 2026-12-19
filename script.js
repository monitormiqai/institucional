const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

function closeMenu() {
  if (!toggle || !nav) return;
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Abrir menu");
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) closeMenu();
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

/* Modal da Avaliação MIQAI */
(() => {
  const modal = document.getElementById("assessment-modal");
  if (!modal) return;
  const openers = document.querySelectorAll("[data-open-assessment]");
  const closers = modal.querySelectorAll("[data-close-assessment]");
  const closeButton = modal.querySelector(".assessment-close");
  let previousFocus = null;

  function openAssessment() {
    if (typeof closeMenu === "function") closeMenu();
    previousFocus = document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("assessment-open");
    closeButton?.focus();
  }
  function closeAssessment() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("assessment-open");
    if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
  }
  openers.forEach((button) => button.addEventListener("click", openAssessment));
  closers.forEach((button) => button.addEventListener("click", closeAssessment));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) closeAssessment();
  });
})();
