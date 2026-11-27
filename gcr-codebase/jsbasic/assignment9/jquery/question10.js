$(function () {
  var registeredEmails = ["already@brightpath.example"];
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  $("#registration-form").on("submit", function (event) {
    event.preventDefault();
    var values = {
      name: $("#name").val().trim(),
      email: $("#email").val().trim().toLowerCase(),
      password: $("#password").val()
    };
    var errors = {
      name: values.name ? "" : "Name is required.",
      email: !emailPattern.test(values.email) ? "Enter a valid email address." :
        registeredEmails.indexOf(values.email) !== -1 ? "This email is already registered." : "",
      password: values.password.length >= 8 ? "" : "Password must be at least 8 characters."
    };
    var isValid = true;

    // Apply inline error styles and messages to each invalid field on every submission.
    $.each(errors, function (field, message) {
      var $input = $("#" + field);
      var $error = $input.siblings(".field-error");
      $input.css("border-color", message ? "#c62828" : "");
      $input.attr("aria-invalid", message ? "true" : "false");
      $error.text(message);
      if (message) isValid = false;
    });

    $("#registration-success").prop("hidden", !isValid);
    if (isValid) {
      registeredEmails.push(values.email);
      this.reset();
      $("#name, #email, #password").css("border-color", "").attr("aria-invalid", "false");
      $(".field-error").empty();
    }
  });
});
