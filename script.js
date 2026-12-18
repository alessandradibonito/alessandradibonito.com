/* ==============================
   THEME TOGGLE
============================== */

const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);

  if (theme === "dark") {
    themeToggle.innerHTML = `
      <i class="fa-solid fa-moon"></i>
      <span>Dark</span>
    `;
  } else {
    themeToggle.innerHTML = `
      <i class="fa-solid fa-sun"></i>
      <span>Light</span>
    `;
  }
}

// Always start in Light mode
setTheme("morning");

themeToggle.addEventListener("click", () => {
  const currentTheme = root.getAttribute("data-theme");
  const newTheme = currentTheme === "morning" ? "dark" : "morning";

  setTheme(newTheme);
});

/* ==============================
   TYPING ANIMATION
============================== */

const typingText = document.querySelector(".typing-text");

const words = [
  "Junior Data Analyst"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (deleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }

  typingText.textContent =
    currentWord.substring(0, characterIndex);

  let speed = deleting ? 55 : 100;

  if (!deleting && characterIndex === currentWord.length) {
    speed = 1500;
    deleting = true;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

/* ==============================
   ACTIVE NAVIGATION LINK
============================== */

const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute("id");

        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentId}`
          );
        });
      }
    });
  },
  {
    threshold: 0.35
  }
);

sections.forEach((section) => {
  observer.observe(section);
});