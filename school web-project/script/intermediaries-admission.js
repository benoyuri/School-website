 const courseData = {
      "Computer Science": ["Programming Fundamentals", "Data Structures & Algorithms"],
      "Business Studies": ["Principles of Management", "Financial Accounting"],
      "Mass Communication": ["Introduction to Journalism", "Public Relations & Advertising"],
      "Political Science & Admin": ["Political Theory", "Public Administration & Policy Studies"],
      "Accounting & Finance": ["Financial Accounting", "Corporate Finance"],
      "Science Lab Technology": ["Microbiology & Laboratory Techniques", "Analytical Chemistry"],
      "Economics & Statistics": ["Microeconomics", "Statistical Methods"],
      "Psychology & Sociology": ["Introduction to Psychology", "Introduction to Sociology"]
    };

    const diplomaSelect = document.getElementById("diploma");
    const coursesDiv = document.getElementById("courses");
    const courseList = document.getElementById("courseList");
    const selectedCoursesInput = document.getElementById("selectedCourses");

    diplomaSelect.addEventListener("change", function() {
      const selected = this.value;
      courseList.innerHTML = "";
      selectedCoursesInput.value = "";

      if (courseData[selected]) {
        courseData[selected].forEach(course => {
          const checkbox = document.createElement("input");
          checkbox.type = "checkbox";
          checkbox.value = course;
          checkbox.name = "course_options";

          const label = document.createElement("label");
          label.appendChild(checkbox);
          label.appendChild(document.createTextNode(" " + course));

          courseList.appendChild(label);
        });
        coursesDiv.style.display = "block";
      } else {
        coursesDiv.style.display = "none";
      }
    });

    // Handle Formspree submission
    const form = document.getElementById("regForm");
    const thankyou = document.getElementById("thankyou");

    form.addEventListener("submit", async function(e) {
      e.preventDefault();

      // Collect checked courses
      const checkedCourses = [];
      document.querySelectorAll("input[name='course_options']:checked").forEach(cb => {
        checkedCourses.push(cb.value);
      });
      selectedCoursesInput.value = checkedCourses.join(", ");

      const formData = new FormData(form);

      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        form.style.display = "none";
        thankyou.style.display = "block";
        form.reset();
      } else {
        alert("Something went wrong. Please try again.");
      }
    });