document.addEventListener("DOMContentLoaded", () => {
  // --- SCROLL ANIMATIONS (Intersection Observer) ---
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.15,
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        // Stop observing once animation has triggered
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const revealElements = document.querySelectorAll(".reveal");
  revealElements.forEach((el) => observer.observe(el));

  // Force active state for hero elements immediately on load
  setTimeout(() => {
    const heroReveals = document.querySelectorAll(".hero .reveal");
    heroReveals.forEach((el) => el.classList.add("active"));
  }, 100);

  // --- FAQ ACCORDION LOGIC ---
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      // Check if current item is already open
      const isActive = item.classList.contains("active");

      // Close all other FAQ items first
      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("active");
      });

      // Toggle the clicked item
      if (!isActive) {
        item.classList.add("active");
      }
    });
  });
});
