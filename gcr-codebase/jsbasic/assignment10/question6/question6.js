(function () {
  var apiUrl = "http://localhost:3006/users";
  var form = document.getElementById("registration-form");
  var submitButton = document.getElementById("submit-registration");
  var status = document.getElementById("registration-status");

  function showStatus(message, type) {
    status.className = "status" + (type ? " " + type : "");
    status.textContent = message;
  }

  function showFieldError(id, message) {
    document.getElementById(id + "-error").textContent = message;
    document.getElementById(id).setAttribute("aria-invalid", message ? "true" : "false");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    showFieldError("name", "");
    showFieldError("email", "");
    showStatus("", "");

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim().toLowerCase();
    if (!name || !email || !document.getElementById("email").validity.valid) {
      if (!name) showFieldError("name", "Enter your name.");
      if (!email || !document.getElementById("email").validity.valid) {
        showFieldError("email", "Enter a valid email address.");
      }
      return;
    }

    submitButton.disabled = true;
    showStatus("Checking email...", "");

    // Query only this question's users endpoint before posting the new record.
    axios.get(apiUrl, { params: { email: email } })
      .then(function (response) {
        if (!Array.isArray(response.data)) throw new Error("The users response was not a list.");
        var exists = response.data.some(function (user) {
          return String(user.email).toLowerCase() === email;
        });
        if (exists) {
          showFieldError("email", "Email already registered.");
          showStatus("Email already registered.", "error");
          return null;
        }
        return axios.post(apiUrl, { name: name, email: email });
      })
      .then(function (response) {
        if (!response) return;
        form.reset();
        showStatus("Registration successful. Welcome, " + name + "!", "success");
      })
      .catch(function (error) {
        console.error("Registration request failed:", error);
        showStatus("Could not complete registration. Check that the Q6 JSON Server is running and try again.", "error");
      })
      .finally(function () {
        submitButton.disabled = false;
      });
  });
})();
