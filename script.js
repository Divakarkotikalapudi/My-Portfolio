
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

  "ECE Student",

  "Tech Enthusiast"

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

    setTimeout(type, 1400);

  }

  else {

    setTimeout(type, 100);

  }

})();

// Scroll Reveal Animation

const observer = new IntersectionObserver((entries) => {

  entries.forEach((entry) => {

    if (entry.isIntersecting) {

      entry.target.classList.add("show");

    }

  });

});

const hiddenElements = document.querySelectorAll(

  ".card, .skill-card, .project-card, .contact-card"

);

hiddenElements.forEach((el) => {

  el.classList.add("hidden");

  observer.observe(el);

});

// Navbar Shadow On Scroll

window.addEventListener("scroll", () => {

  const header = document.querySelector(".navbar");

  if (window.scrollY > 50) {

    header.style.transform = "translateY(-2px)";

  }

  else {

    header.style.transform = "translateY(0px)";

  }

});

// Active Nav Link

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach((section) => {

    const sectionTop = section.offsetTop;

    if (pageYOffset >= sectionTop - 200) {

      current = section.getAttribute("id");

    }

  });

  navItems.forEach((a) => {

    a.classList.remove("active-link");

    if (a.getAttribute("href").includes(current)) {

      a.classList.add("active-link");

    }

  });

});
