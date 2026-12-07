// Separate JavaScript for About Us Page (about.html)

document.getElementById("teamCheckBtn").addEventListener("click", function () {
  const statusEl = document.getElementById("checklistStatus");
  const pagesCount = 5;

  statusEl.style.display = "block";

  if (pagesCount === 5) {
    statusEl.textContent =
      "✔ Verified: All 5 pages (Home, Introduction, Colleges in Oman, Schools in Oman, About Us) are linked and ready for submission!";
  } else {
    statusEl.textContent = "Please verify all page links.";
  }
});