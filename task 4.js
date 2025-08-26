const header = document.querySelector("header");
const navLinks = document.querySelector(".nav-links");
const sections = document.querySelectorAll(".home-content, .about-text, .project-card");
const homeContent = document.querySelector(".home-content");
const homeImg = document.querySelector(".home-img");

// Fade-in background + show home after 0.5s
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
  
  setTimeout(() => {
    homeContent.classList.add("show");
    homeImg.classList.add("show");
  }, 500);
});

// Scroll effect for navbar and animations
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.style.background = "rgba(0,0,0,0.95)";
    header.style.padding = "10px 50px";
  } else {
    header.style.background = "rgba(0,0,0,0.7)";
    header.style.padding = "15px 50px";
  }

  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if(rect.top < window.innerHeight - 100){
      sec.classList.add("show");
    }
  });
});

// Mobile menu toggle
const mobileMenu = document.createElement("div");
mobileMenu.classList.add("hamburger");
mobileMenu.innerHTML = "&#9776;";
document.querySelector(".navbar").appendChild(mobileMenu);

mobileMenu.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Close menu when link clicked (mobile)
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});
