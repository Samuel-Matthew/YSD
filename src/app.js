// Centralized JavaScript for YSD Hotel
// Add common functionality here

document.addEventListener("DOMContentLoaded", function () {
  // Hamburger Menu Toggle
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileMenuLinks = mobileMenu?.querySelectorAll("a");

  if (hamburgerBtn && mobileMenu) {
    hamburgerBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      mobileMenu.classList.toggle("hidden");
      hamburgerBtn.classList.toggle("active");
    });

    // Close menu when a link is clicked
    mobileMenuLinks?.forEach((link) => {
      link.addEventListener("click", function () {
        mobileMenu.classList.add("hidden");
        hamburgerBtn.classList.remove("active");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {
      const isClickInsideMenu = mobileMenu.contains(event.target);
      const isClickOnButton = hamburgerBtn.contains(event.target);

      if (
        !isClickInsideMenu &&
        !isClickOnButton &&
        !mobileMenu.classList.contains("hidden")
      ) {
        mobileMenu.classList.add("hidden");
        hamburgerBtn.classList.remove("active");
      }
    });
  }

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
