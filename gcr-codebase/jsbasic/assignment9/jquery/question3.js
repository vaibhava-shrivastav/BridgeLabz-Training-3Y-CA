$(function () {
  // Keep the visual state and accessible expanded state in sync.
  $(".faq-question").on("click", function () {
    var $question = $(this);
    var $answer = $question.next(".answer");
    var isOpen = !$answer.is(":visible");
    $answer.stop(true, true)[isOpen ? "slideDown" : "slideUp"](180);
    $question.attr("aria-expanded", isOpen);
  }).on("dblclick", function () {
    $(".answer").stop(true, true).slideUp(180);
    $(".faq-question").attr("aria-expanded", "false");
  }).on("mouseenter", function () {
    $(this).css("color", "#315ed0");
  }).on("mouseleave", function () {
    if (!$(this).hasClass("question-focused")) $(this).css("color", "");
  });

  $(".answer input").on("focus", function () {
    $(this).closest(".faq-item").find(".faq-question").addClass("question-focused");
  }).on("blur", function () {
    $(this).closest(".faq-item").find(".faq-question")
      .removeClass("question-focused").css("background-color", "");
  });
});
