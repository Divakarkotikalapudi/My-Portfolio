// Theme Toggle

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light-theme");

});

// Mobile Menu

const menuBtn = document.getElementById("menu-btn");

const navLinks = document.getElementById("nav-links");

menuBtn.addEventListener("click", () => {

  navLinks.classList.toggle("active");

});

// Typing Animation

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