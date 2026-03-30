/* TAB SWITCHING */

const tabButtons = document.querySelectorAll(".tab-btn");
const sections = document.querySelectorAll(".events-section");

tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabButtons.forEach(b => b.classList.remove("active"));
    sections.forEach(sec => sec.classList.remove("show"));

    btn.classList.add("active");
    document.getElementById(btn.dataset.target).classList.add("show");
  });
});

/* APPLY MODAL */

const applyButtons = document.querySelectorAll(".play-btn");
const applyModal = document.getElementById("applyModal");
const applyOverlay = document.getElementById("applyOverlay");
const closeApply = document.getElementById("closeApply");

applyButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    applyModal.classList.add("show");
    applyOverlay.classList.add("show");
  });
});

closeApply.addEventListener("click", () => {
  applyModal.classList.remove("show");
  applyOverlay.classList.remove("show");
});

applyOverlay.addEventListener("click", () => {
  applyModal.classList.remove("show");
  applyOverlay.classList.remove("show");
});
