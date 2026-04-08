// Centralized JavaScript for YSD Hotel
// Add common functionality here

document.addEventListener("DOMContentLoaded", function () {
  // Material icons initialization (if needed)
  // Note: These are loaded via CDN in HTML, no JS initialization needed

  // Initialize any interactive components

  // Example: Smooth scroll for nav links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href !== "#" && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });

  // Example: Button state handling
  const bookButtons = document.querySelectorAll('[class*="cta-gradient"]');
  bookButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Add click handling here
      console.log("Book Now clicked");
    });
  });
});
