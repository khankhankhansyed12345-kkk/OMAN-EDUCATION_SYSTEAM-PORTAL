// Separate JavaScript for Home Page (index.html)

// 1. Greeting Prompt Function
document.getElementById("greetBtn").addEventListener("click", function () {
  const studentName = prompt("What is your name?");
  const banner = document.getElementById("greetingBanner");

  if (studentName === null || studentName.trim() === "") {
    banner.textContent = "🎓 Welcome to the Oman Education Portal!";
  } else {
    banner.textContent = `🎓 Welcome, ${studentName.trim()}, to the Oman Education Portal!`;
  }
});

// 2. Toggle / Display Current Date Function
document.getElementById("dateBtn").addEventListener("click", function () {
  const dateDisplay = document.getElementById("dateDisplay");
  const today = new Date();
  
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  dateDisplay.textContent = "📅 Today's Date: " + today.toLocaleDateString('en-US', options);
});