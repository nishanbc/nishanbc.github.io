
// NISHAN B.C. - PORTFOLIO JAVASCRIPT

// 1. Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
        const isOpen = navigation.classList.toggle("active");

        menuButton.setAttribute("aria-expanded", isOpen);
    });
}

// 2. Typing animation
const phrases = [
    "Science Student",
    "Technology Learner",
    "Student Leader",
    "Cricket Enthusiast"
];

const typingElement = document.querySelector("#typing-text");

let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingElement) return;

    const currentPhrase = phrases[phraseIndex];

    if (!deleting) {
        characterIndex++;
        typingElement.textContent =
            currentPhrase.substring(0, characterIndex);

        if (characterIndex === currentPhrase.length) {
            deleting = true;
            setTimeout(typeEffect, 1300);
            return;
        }
    } else {
        characterIndex--;
        typingElement.textContent =
            currentPhrase.substring(0, characterIndex);

        if (characterIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
        }
    }

    setTimeout(typeEffect, deleting ? 45 : 85);
}

typeEffect();

// 3. Reveal sections on scrolling
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".section").forEach(section => {
    section.classList.add("reveal");
    observer.observe(section);
});

// 4. Back to top button
const topButton = document.querySelector("#back-to-top");

if (topButton) {
    window.addEventListener("scroll", () => {
        topButton.classList.toggle("show", window.scrollY > 400);
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// 5. Automatic copyright year
const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
      }
          
