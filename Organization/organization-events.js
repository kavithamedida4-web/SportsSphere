// Tabs
document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

// Overlay open
const playersOverlay = document.getElementById("playersOverlay");
const progressOverlay = document.getElementById("progressOverlay");
const detailsOverlay = document.getElementById("detailsOverlay");

document.querySelectorAll(".view-applications").forEach(btn => {
  btn.addEventListener("click", () => playersOverlay.style.display="flex");
});
document.querySelectorAll(".view-progress").forEach(btn => {
  btn.addEventListener("click", () => progressOverlay.style.display="flex");
});
document.querySelectorAll(".view-details").forEach(btn => {
  btn.addEventListener("click", () => detailsOverlay.style.display="flex");
});

// Overlay close
document.querySelectorAll(".close-overlay").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".overlay").style.display="none";
  });
});

// Approve/Reject Players
document.querySelectorAll(".accept").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.parentElement.innerHTML = '<span class="badge" style="background:#22c55e;color:#020617;">Accepted</span>';
  });
});
document.querySelectorAll(".reject").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest(".player-card").remove();
  });
});
