// Separate JavaScript for Introduction Page (introduction.html)

// 1. Study Tip Toggle with IF Condition + Highlight Effect
let tipIndex = 0;
const stageBtn = document.getElementById("stageBtn");
const noteEl = document.getElementById("stageNote");

stageBtn.addEventListener("click", function () {
  noteEl.classList.add("highlighted-tip");

  if (tipIndex === 0) {
    noteEl.textContent = "Basic & Post-Basic Tip: Build strong daily study habits and solve past papers early.";
    tipIndex = 1;
  } else {
    noteEl.textContent = "Higher Education Tip: Align your major with your interests and Oman Vision 2040 growth sectors.";
    tipIndex = 0;
  }
});

// 2. Switch Iframe Source Pages & Active Button State
const loadVisionBtn = document.getElementById("loadVisionBtn");
const loadTipsBtn = document.getElementById("loadTipsBtn");
const introFrame = document.getElementById("introFrame");

loadVisionBtn.addEventListener("click", function () {
  introFrame.src = "vision2040.html";
  loadVisionBtn.classList.add("active-btn");
  loadTipsBtn.classList.remove("active-btn");
});

loadTipsBtn.addEventListener("click", function () {
  introFrame.src = "tips.html";
  loadTipsBtn.classList.add("active-btn");
  loadVisionBtn.classList.remove("active-btn");
});