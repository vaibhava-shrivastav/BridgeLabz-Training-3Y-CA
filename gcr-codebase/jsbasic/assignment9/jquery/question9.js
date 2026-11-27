(function () {
  // Keep the older jQuery instance on window and retain the newer one in its own alias.
  var jqueryV2 = window.jQuery.noConflict(true);
  var jqueryV1 = window.jQuery;
  var carouselIndex = 0;
  var $slides = jqueryV1(".carousel-slide");

  // Version 1 owns the rotating carousel and widget selection.
  $slides.hide().eq(0).show();
  window.setInterval(function () {
    var nextIndex = (carouselIndex + 1) % $slides.length;
    $slides.eq(carouselIndex).stop(true, true).fadeOut(250, function () {
      $slides.eq(nextIndex).fadeIn(250);
      carouselIndex = nextIndex;
    });
  }, 4000);

  jqueryV1(".widget").on("click", function () {
    jqueryV1(".widget").removeClass("active-widget");
    jqueryV1(this).addClass("active-widget");
  });

  // Version 2 handles notification modal events and dynamically positioned tooltips.
  jqueryV2("#show-notification").on("click", function () {
    jqueryV2("#notification-modal").addClass("open");
  });
  jqueryV2("#close-notification, #notification-modal").on("click", function (event) {
    if (event.target === this || event.currentTarget.id === "close-notification") {
      jqueryV2("#notification-modal").removeClass("open");
    }
  });

  jqueryV2(".widget").on("mouseenter focus", function () {
    var $widget = jqueryV2(this);
    var offset = $widget.offset();
    jqueryV2("<span>", { class: "tooltip", text: $widget.attr("data-tooltip") })
      .appendTo("body")
      .css({ left: offset.left, top: offset.top + $widget.outerHeight() + 6 });
  }).on("mouseleave blur", function () {
    jqueryV2(".tooltip").remove();
  });
})();
