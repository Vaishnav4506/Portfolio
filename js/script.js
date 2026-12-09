/* =========================================================
   VAISHNAV S — PORTFOLIO INTERACTIONS
   Vanilla JavaScript only. Each feature is kept in a small,
   beginner-friendly section.
   ========================================================= */

// 1. Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 2. Typing animation in the hero section
const typingText = document.getElementById("typingText");
const roles = ["BCA 1st-Year Student", "Curious Problem Solver", "Future Tech Professional"];
let roleIndex = 0;
let letterIndex = roles[0].length;
let deleting = true;

function typeRole() {
  const currentRole = roles[roleIndex];

  if (deleting) {
    letterIndex--;
    typingText.textContent = currentRole.slice(0, letterIndex);
  } else {
    letterIndex++;
    typingText.textContent = currentRole.slice(0, letterIndex);
  }

  let delay = deleting ? 55 : 95;

  if (!deleting && letterIndex === currentRole.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && letterIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    delay = 350;
  }

  window.setTimeout(typeRole, delay);
}
window.setTimeout(typeRole, 1800);

// 3. Reveal elements as they enter the screen
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  // Fallback for older browsers
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

// 4. Highlight the navigation link for the current section
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => sectionObserver.observe(section));

// 5. Dark / light theme toggle
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.body.classList.remove("light-theme");
  themeToggle.textContent = "☼";
  themeToggle.setAttribute("aria-label", "Switch to light mode");
} else {
  document.body.classList.add("light-theme");
  themeToggle.textContent = "☾";
  themeToggle.setAttribute("aria-label", "Switch to dark mode");
}

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-theme");
  themeToggle.textContent = isLight ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
});

// 6. Back-to-top button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 7. Certificate preview modal
const certificateModal = document.getElementById("certificateModal");
const modalTitle = document.getElementById("modalTitle");
const modalOrg = document.getElementById("modalOrg");
const modalDate = document.getElementById("modalDate");
const modalImageWrap = document.getElementById("modalImageWrap");

document.querySelectorAll(".certificate-view").forEach((button) => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.title || "Certificate";
    modalOrg.textContent = `Organisation: ${button.dataset.org || "Add organisation"}`;
    modalDate.textContent = `Completed: ${button.dataset.date || "Add date"}`;
    modalImageWrap.innerHTML = "";

    // Add a certificate image path in data-image to show the real certificate.
    if (button.dataset.image) {
      const image = document.createElement("img");
      image.src = button.dataset.image;
      image.alt = `Certificate: ${modalTitle.textContent}`;
      modalImageWrap.appendChild(image);
    }

    certificateModal.hidden = false;
    document.body.style.overflow = "hidden";
  });
});

function closeCertificateModal() {
  certificateModal.hidden = true;
  document.body.style.overflow = "";
}

certificateModal.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeCertificateModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !certificateModal.hidden) {
    closeCertificateModal();
  }
});

// 8. Contact form validation
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = contactForm.elements.name.value.trim();
  const email = contactForm.elements.email.value.trim();
  const subject = contactForm.elements.subject.value.trim();
  const message = contactForm.elements.message.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    formMessage.textContent = "Please complete all fields before continuing.";
    formMessage.style.color = "#FF9B78";
    return;
  }

  if (!emailPattern.test(email)) {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.style.color = "#FF9B78";
    return;
  }

  // No backend is connected. Prepare an email in the visitor's email app.
  const recipient = "YOUR-EMAIL@example.com"; // Replace with your real email address.
  const mailSubject = encodeURIComponent(subject);
  const mailBody = encodeURIComponent(`Hi Vaishnav,\n\n${message}\n\nFrom: ${name}\nReply email: ${email}`);
  formMessage.textContent = "Your email app should open with the message prepared. Nothing is sent by this website.";
  formMessage.style.color = "#61D095";
  window.location.href = `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;
});

// 9. Current year in the footer
document.getElementById("currentYear").textContent = new Date().getFullYear();

// 10. Keep placeholder links from jumping to the top of the page.
// Replace each # with a real URL when your project or proof is published.
document.querySelectorAll('a.placeholder-link').forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      alert("Replace this placeholder with your real project, profile or proof link.");
    }
  });
});
