/* ===============================
   HAMBURGER MENU
================================ */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    navLinks.classList.toggle("active");
  });
}

/* ===============================
   DROPDOWN MENU
================================ */
const dropdownToggle = document.querySelector(".dropdown-toggle");
const dropdownMenu = document.querySelector(".dropdown-menu");

if (dropdownToggle && dropdownMenu) {
  dropdownToggle.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropdownMenu.classList.toggle("show");
  });
}

/* ===============================
   TUTUP MENU SAAT KLIK LUAR
================================ */
document.addEventListener("click", () => {
  if (navLinks) navLinks.classList.remove("active");
  if (dropdownMenu) dropdownMenu.classList.remove("show");
});




/* ======================================
   ANIMASI GALERI SAAT DI SCROLL
====================================== */
const galeriItems = document.querySelectorAll(".galeri-item");

const galeriObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      galeriObserver.unobserve(entry.target); // animasi sekali
    }
  });
}, {
  threshold: 0.2
});

galeriItems.forEach(item => {
  galeriObserver.observe(item);
});