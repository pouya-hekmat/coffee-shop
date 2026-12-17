const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

toggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    menuCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

const themeSwitch = document.querySelector(".theme-switch");
const switchIcon = document.querySelector(".switch-icon");
const root = document.documentElement;

function applyTheme(theme) {
  if (theme === "dark") {
    root.setAttribute("data-theme", "dark");
    switchIcon.textContent = "☀️";
  } else {
    root.removeAttribute("data-theme");
    switchIcon.textContent = "🌙";
  }
}

applyTheme(localStorage.getItem("theme") || "light");

themeSwitch.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  localStorage.setItem("theme", next);
  applyTheme(next);

  themeSwitch.classList.add("pulled");
  themeSwitch.addEventListener(
    "animationend",
    () => themeSwitch.classList.remove("pulled"),
    { once: true },
  );
});
