$(function () {
  var hour = new Date().getHours();
  var timeOfDay = hour < 12 ? "Morning" : hour < 18 ? "Afternoon" : "Evening";
  var $greeting = $("#greeting");

  // Set a time-aware greeting and keep it clickable by mouse and keyboard.
  $greeting.text("Good " + timeOfDay + ", welcome to BrightPath!");
  $greeting.on("click keydown", function (event) {
    if (event.type === "click" || event.key === "Enter" || event.key === " ") {
      if (event.type === "keydown") event.preventDefault();
      alert($greeting.text());
    }
  });

  $("#change-greeting").on("click", function () {
    $greeting.text("Believe you can, and you are halfway there. - Theodore Roosevelt");
  });

  $("#toggle-welcome").on("click", function () {
    var $message = $("#welcome-message");
    $message.toggle();
    $(this).text($message.is(":visible") ? "Hide welcome message" : "Show welcome message");
  });
});
