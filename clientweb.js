// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Form validation
const form = document.querySelector("form");
form.addEventListener("submit", function(e) {
  const email = form.querySelector("input[type='email']");
  const message = form.querySelector("textarea");

  if (email.value.trim() === "" || message.value.trim() === "") {
    e.preventDefault();
    alert("Please fill in both email and message before submitting.");
  }
});

// Fade-in animation on scroll
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in");
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  observer.observe(section);
});