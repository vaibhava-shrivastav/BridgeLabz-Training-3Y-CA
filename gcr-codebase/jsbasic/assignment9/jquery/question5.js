$(function () {
  // A manager highlights only employees whose data-manager points to that manager.
  $(".manager-button").on("click", function () {
    var manager = $(this).closest(".team-member").attr("data-name");
    $(".team-member").removeClass("highlight");
    $(".team-member[data-manager='" + manager + "']").addClass("highlight");
  });

  // The contact paragraph immediately follows its employee, so .next() finds it directly.
  $(".team-member").on("mouseenter", function () {
    $(this).next(".contact-info").stop(true, true).slideDown(120);
    $(this).find(".contact-info").stop(true, true).slideDown(120);
  }).on("mouseleave", function () {
    $(this).next(".contact-info").stop(true, true).slideUp(120);
    $(this).find(".contact-info").stop(true, true).slideUp(120);
  });

  $(".department-title").on("click", function () {
    var $department = $(this).closest(".department");
    $department.children(".team-member").toggleClass("highlight");
  });

  $("#random-employee").on("click", function () {
    var $employees = $(".team-member:not(.manager)");
    var $employee = $employees.eq(Math.floor(Math.random() * $employees.length));
    $(".team-member").removeClass("highlight");
    $employee.siblings(".team-member").addClass("highlight");
    $employee.addClass("highlight");
  });

  $("#toggle-team").on("click", function () {
    var $members = $(this).parent().parent().find(".team-member");
    var shouldCollapse = !$members.first().hasClass("collapsed");
    $members.toggleClass("collapsed", shouldCollapse);
    $(this).text(shouldCollapse ? "Expand team" : "Collapse team");
  });
});
