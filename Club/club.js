// ================= SELECT ELEMENTS =================
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const notifyBtn = document.querySelector(".notify-btn");
const notifyBox = document.querySelector(".notification-dropdown");

// ================= MOBILE MENU TOGGLE =================
menuToggle.addEventListener("click", (e) => {
  e.stopPropagation(); // Prevent immediate close when clicking toggle
  mobileMenu.classList.toggle("show"); // Toggle slide-in menu
  notifyBox.classList.remove("show");  // Hide notification dropdown if open
});

// ================= NOTIFICATION TOGGLE =================
notifyBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  notifyBox.classList.toggle("show");   // Toggle notification dropdown
  mobileMenu.classList.remove("show");  // Hide mobile menu if open
});

// ================= CLOSE DROPDOWNS WHEN CLICKING OUTSIDE =================
document.addEventListener("click", (e) => {
  if (!e.target.closest(".navbar") && !e.target.closest(".mobile-menu")) {
    mobileMenu.classList.remove("show");
    notifyBox.classList.remove("show");
  }
});

// ================= OPTIONAL: CLOSE ON ESCAPE KEY =================
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    mobileMenu.classList.remove("show");
    notifyBox.classList.remove("show");
  }
});