$(function () {
  var $banners = $(".banner");
  var currentIndex = 0;
  $banners.hide().eq(0).show();

  $("#hide-banners").on("click", function () { $banners.stop(true, true).hide(); });
  $("#show-banners").on("click", function () { $banners.stop(true, true).show(); });
  $("#slide-up").on("click", function () { $banners.stop(true, true).slideUp(250); });
  $("#slide-down").on("click", function () { $banners.stop(true, true).slideDown(250); });
  $("#fade-out").on("click", function () { $banners.stop(true, true).fadeOut(350); });
  $("#fade-in").on("click", function () { $banners.stop(true, true).fadeIn(350); });
  $(".hide-banner").on("click", function () {
    $(this).closest(".banner").stop(true, true).fadeOut(250);
  });

  // Rotate one banner at a time; stop queued effects to avoid overlap with manual controls.
  window.setInterval(function () {
    var nextIndex = (currentIndex + 1) % $banners.length;
    $banners.eq(currentIndex).stop(true, true).fadeOut(300, function () {
      $banners.eq(nextIndex).stop(true, true).fadeIn(300);
      currentIndex = nextIndex;
    });
  }, 5000);
});
