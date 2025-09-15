const programCourses = {
  "BSC Computer Science": ["Computer Science", "Innovative Technology"],
  "BSC Business Admin": ["Business Studies", "Management"],
  "BSC Accounting": ["Financial Accounting", "Auditing"],
  "BSC Economics": ["Microeconomics", "Macroeconomics"],
  "BSC Political Science": ["Political Theory", "International Relations"],
  "BSC Micro-Biology": ["Cell Biology", "Immunology"],
  "BSC Psychology": ["Cognitive Psychology", "Developmental Psychology"],
  "BSC Human Resources": ["Human Resource Management", "Organizational Behaviour"]
};

const programSelect = document.getElementById("program");
const coursesContainer = document.getElementById("coursesContainer");

programSelect.addEventListener("change", function () {
  const selectedProgram = this.value;
  coursesContainer.innerHTML = ""; // Clear old courses

  if (programCourses[selectedProgram]) {
    programCourses[selectedProgram].forEach(course => {
      const card = document.createElement("label");
      card.className = "course-card";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.name = "courses";
      checkbox.value = course;

      card.appendChild(checkbox);
      card.append(" " + course);
      coursesContainer.appendChild(card);
    });
  }
});

// Form submission handling
const form = document.getElementById("admissionForm");
const successMessage = document.getElementById("successMessage");

// Hide success message initially
successMessage.style.display = "none";

form.addEventListener("submit", function(event) {
  event.preventDefault();

  // Form validation
  const name = form.elements["name"].value.trim();
  const email = form.elements["email"].value.trim();
  const phone = form.elements["phone"].value.trim();
  const selectedCourses = document.querySelectorAll('input[name="courses"]:checked');

  if (!name || !email || !phone) {
    alert("Please fill in all required fields.");
    return;
  }

  if (selectedCourses.length === 0) {
    alert("Please select at least one course.");
    return;
  }

  // Email format validation
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address (e.g., example@gmail.com).");
    return;
  }

  // Submitting form using fetch API
  const formData = new FormData(form);
  fetch(form.action, {
    method: form.method,
    body: formData,
    headers: {
      'Accept': 'application/json'
    }
  }).then(response => {
    console.log("Fetch response status:", response.status);
    if (response.ok) {
      successMessage.style.display = "block";
      form.reset();
    } else {
      alert("Oops! There was a problem submitting your form");
    }
  }).catch(error => {
    console.error("Fetch error:", error);
    alert("Oops! There was a problem submitting your form");
  });
});
