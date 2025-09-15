// JavaScript for mobile navigation menu toggle
function showMenu() {
    var navLinks = document.getElementById('nav-links');
    navLinks.style.right = '0';
}

function hideMenu() {
    var navLinks = document.getElementById('nav-links');
    navLinks.style.right = '-200px';
}

// Optionally, close menu when clicking outside (for better UX)
document.addEventListener('click', function(event) {
    var navLinks = document.getElementById('nav-links');
    var menuBtn = document.querySelector('.menu-btn');
    var closeBtn = document.querySelector('.close-btn');
    if (!navLinks.contains(event.target) && !menuBtn.contains(event.target) && navLinks.style.right === '0') {
        hideMenu();
    }
});

// Fixed nav on scroll
var nav = document.querySelector('.nav-container');
window.addEventListener('scroll', function() {
    if (window.scrollY > 0) {
        nav.classList.add('fixed');
        document.body.style.paddingTop = '80px';
    } else {
        nav.classList.remove('fixed');
        document.body.style.paddingTop = '0';
    }
});

  
// Contact Form
const form = document.querySelector("#contact form");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  //  form validation
  const name = form.elements["name"].value.trim();
  const email = form.elements["email"].value.trim();
  const description = form.elements["description"].value.trim();

  if (!name || !email || !description) {
    alert("Please fill in all fields.");
    return;
  }

  //  email format validation
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address (e.g., example@gmail.com).");
    return;
  }

  // Submitng form using fetch API
  const formData = new FormData(form);
  fetch(form.action, {
    method: form.method,
    body: formData,
    headers: {
      'Accept': 'application/json'
    }
  }).then(response => {
    if (response.ok) {
      successMessage.style.display = "block";
      form.reset();
    } else {
      alert("Oops! There was a problem submitting your form");
    }
  }).catch(error => {
    alert("Oops! There was a problem submitting your form");
  });
});

