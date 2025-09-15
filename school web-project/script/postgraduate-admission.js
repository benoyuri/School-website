 const form = document.getElementById("pgForm");
    const thankyou = document.getElementById("thankyou");

    form.addEventListener("submit", async function(e) {
      e.preventDefault(); // stop default submit
      const formData = new FormData(form);

      const response = await fetch(form.action, {
        method: "POST",
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        form.style.display = "none";  // hide form
        thankyou.style.display = "block";  // show thank you
        form.reset(); // clear fields
      } else {
        alert("Something went wrong. Please try again.");
      }
    });