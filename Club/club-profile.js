const overlay = document.getElementById("overlay");

// ADD POST MODAL
const addPostBtn = document.querySelector(".club-btn:nth-child(3)"); // Add Post button
const addPostModal = document.getElementById("addPostModal");
const closeAddPost = document.getElementById("closeAddPost");

// EVENT MODAL
const postEventBtn = document.getElementById("postEventBtn");
const eventModal = document.getElementById("eventModal");
const closeEvent = document.getElementById("closeEvent");

// MEMBERS MODAL
const viewMembersBtn = document.getElementById("viewMembersBtn");
const membersModal = document.getElementById("membersModal");
const closeMembers = document.getElementById("closeMembers");

// EDIT MODAL
const editBtn = document.querySelector(".club-btn:nth-child(2)");
const editModal = document.getElementById("editModal");
const closeEdit = document.getElementById("closeEdit");

// ================= FUNCTIONS =================
function openModal(modal) {
  modal.classList.add("show");
  overlay.style.display = "block";
}

function closeModal(modal) {
  modal.classList.remove("show");
  overlay.style.display = "none";
}

// ================= EVENT LISTENERS =================
// Add Post
addPostBtn.addEventListener("click", () => openModal(addPostModal));
closeAddPost.addEventListener("click", () => closeModal(addPostModal));

// Event Modal
postEventBtn.addEventListener("click", () => openModal(eventModal));
closeEvent.addEventListener("click", () => closeModal(eventModal));

// Members Modal
viewMembersBtn.addEventListener("click", () => openModal(membersModal));
closeMembers.addEventListener("click", () => closeModal(membersModal));

// Edit Modal
editBtn.addEventListener("click", () => openModal(editModal));
closeEdit.addEventListener("click", () => closeModal(editModal));

// Overlay click closes all modals
overlay.addEventListener("click", () => {
  [addPostModal, eventModal, membersModal, editModal].forEach((modal) =>
    modal.classList.remove("show")
  );
  overlay.style.display = "none";
});
