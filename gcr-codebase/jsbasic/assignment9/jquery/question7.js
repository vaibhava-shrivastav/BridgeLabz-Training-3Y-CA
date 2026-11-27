$(function () {
  var $courses = $(".course");

  function escapeRegExp(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function filterCourses() {
    var query = $("#course-search").val().trim();
    var expression = query ? new RegExp("(" + escapeRegExp(query) + ")", "ig") : null;
    var matches = 0;

    $courses.each(function () {
      var $course = $(this);
      var originalText = $course.text();
      var isMatch = !query || originalText.toLowerCase().indexOf(query.toLowerCase()) !== -1;
      $course.toggle(isMatch).toggleClass("course-match", Boolean(query && isMatch));
      $course.find("mark").each(function () {
        $(this).replaceWith(document.createTextNode($(this).text()));
      });

      if (isMatch) {
        matches += 1;
        if (expression) {
          $course.find("h2, p").each(function () {
            var $text = $(this);
            var safeText = $("<div>").text($text.text()).html();
            $text.html(safeText.replace(expression, "<mark>$1</mark>"));
            $text.find("mark").css({ backgroundColor: "#ffe08a", color: "#172033" });
          });
        }
      }
    });

    $("#course-count").text(matches + (matches === 1 ? " course found" : " courses found"));
  }

  // keyup provides immediate filtering; clearing reuses the same rendering path.
  $("#course-search").on("keyup", filterCourses);
  $("#clear-search").on("click", function () {
    $("#course-search").val("");
    filterCourses();
    $("#course-search").trigger("focus");
  });

  filterCourses();
});
