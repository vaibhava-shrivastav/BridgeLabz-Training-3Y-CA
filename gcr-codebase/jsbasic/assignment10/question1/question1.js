$(function () {
  var apiUrl = "http://localhost:3001/products";
  var activeRequest = null;

  function renderProducts(products) {
    var $results = $("#results").empty();
    if (!products.length) {
      $("#search-status").text("No products found.").show();
      return;
    }

    $("#search-status").empty().hide();
    products.forEach(function (product) {
      var $card = $("<article>", { class: "product-card" });
      $("<img>", { src: product.image, alt: product.name, loading: "lazy" }).appendTo($card);
      $("<h2>").text(product.name).appendTo($card);
      $("<p>", { class: "price" }).text("$" + Number(product.price).toFixed(2)).appendTo($card);
      $results.append($card);
    });
  }

  // Abort stale requests so a slower earlier search cannot replace newer results.
  $("#search-input").on("keyup search", function () {
    var query = $(this).val().trim();
    if (activeRequest) activeRequest.abort();
    if (!query) {
      $("#results").empty();
      $("#search-status").removeClass("error").text("Type to search products.").show();
      return;
    }

    $("#search-status").removeClass("error").text("Loading products...").show();
    activeRequest = $.ajax({
      url: apiUrl,
      method: "GET",
      data: { q: query },
      dataType: "json"
    }).done(renderProducts).fail(function (xhr, status) {
      if (status === "abort") return;
      $("#results").empty();
      $("#search-status").addClass("error").text("Could not load products. Check that the Q1 JSON Server is running.");
    }).always(function () {
      activeRequest = null;
    });
  });
});
