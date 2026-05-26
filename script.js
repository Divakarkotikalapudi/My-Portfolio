// Loader

window.onload = function () {

  const loader = document.getElementById("loader");

  if (loader) {
    loader.style.display = "none";
  }

};

// Mobile Menu

const menuBtn = document.getElementById("menu-btn");

const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("active");

});

// Theme Toggle

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light-theme");

});

// Scroll Progress Bar

window.addEventListener("scroll", () => {

  const scrollTop = document.documentElement.scrollTop;

  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress = (scrollTop / scrollHeight) * 100;

  document.getElementById("progress-bar").style.width =
    progress + "%";

});

// Typing Effect

const typingText = [
  "Aspiring Python Developer",
  "Front-End Developer",
  "ECE Student"
];

let count = 0;

let index = 0;

let currentText = "";

let letter = "";

(function type() {

  if (count === typingText.length) {
    count = 0;
  }

  currentText = typingText[count];

  letter = currentText.slice(0, ++index);

  document.getElementById("typing").textContent = letter;

  if (letter.length === currentText.length) {

    count++;

    index = 0;

    setTimeout(type, 1000);

  } else {

    setTimeout(type, 100);

  }

})();