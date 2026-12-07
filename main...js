// Separate JavaScript for Colleges in Oman Page (colleges.html)

document.getElementById("calcFeeBtn").addEventListener("click", function () {
  const form = document.collegeForm;
  const name = form.studentName.value.trim();
  const courses = parseInt(form.courseCount.value, 10);
  const collegeSelect = form.collegeSelect;
  const feePerCourse = parseInt(collegeSelect.value, 10);
  const selectedInstitution = collegeSelect.options[collegeSelect.selectedIndex].text.split(" (")[0];
  const studyMode = form.studyMode.value;
  const includeScholarship = form.scholarshipInfo.checked;
  const resultBox = document.getElementById("feeResult");

  if (name === "") {
    alert("Please enter your full name first.");
    form.studentName.focus();
    return;
  }

  if (isNaN(courses) || courses < 1) {
    alert("Please enter at least 1 course.");
    form.courseCount.focus();
    return;
  }

  let total = feePerCourse * courses;
  let discountMessage = "";

  if (courses > 3) {
    total -= 100;
    discountMessage = " (100 OMR multi-course discount applied!)";
  }

  let outputHTML = `
    <div>🎓 <strong>Student:</strong> ${name} | <strong>Institution:</strong> ${selectedInstitution} (${studyMode})</div>
    <div>💰 <strong>Estimated Semester Tuition:</strong> ${total} OMR${discountMessage}</div>
  `;

  if (includeScholarship) {
    outputHTML += `<div style="margin-top: 6px; color: #166534;">✅ <strong>Scholarship Note:</strong> Eligible Omani students may apply for MoHERI internal scholarships covering up to 100% of tuition fees.</div>`;
  }

  resultBox.style.display = "block";
  resultBox.innerHTML = outputHTML;

  alert("Estimated Semester Fee for " + name + ": " + total + " OMR" + discountMessage);
});

document.getElementById("resetFormBtn").addEventListener("click", function () {
  const resultBox = document.getElementById("feeResult");
  resultBox.style.display = "none";
  resultBox.innerHTML = "";
});