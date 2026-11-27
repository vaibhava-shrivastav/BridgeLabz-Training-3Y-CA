$(function () {
  // Use data attributes to distinguish discounted and unavailable products.
  $(".product[data-discount='true']").addClass("discounted");

  $(".product").on("click", function (event) {
    if ($(event.target).closest(".favorite").length) return;
    if ($(this).attr("data-stock") === "out") {
      alert("Sorry, this product is currently out of stock.");
    }
    $(this).toggleClass("selected");
  }).on("mouseenter", function () {
    $(this).find(".product-details").stop(true, true).slideDown(150);
  }).on("mouseleave", function () {
    $(this).find(".product-details").stop(true, true).slideUp(150);
  });

  $(".favorite").on("click", function (event) {
    event.stopPropagation();
    var selected = $(this).toggleClass("selected").hasClass("selected");
    $(this).attr("aria-pressed", selected).text(selected ? "Favorited" : "Favorite");
  });
});
