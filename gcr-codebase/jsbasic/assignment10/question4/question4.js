(function () {
  var baseUrl = "http://localhost:3004";

  function fetchCount(resource) {
    return fetch(baseUrl + "/" + resource)
      .then(function (response) {
        if (!response.ok) throw new Error(resource + " request failed with " + response.status);
        return response.json();
      })
      .then(function (records) {
        if (!Array.isArray(records)) throw new Error(resource + " response was not a list");
        return records.length;
      })
      .catch(function (error) {
        console.error("Could not load " + resource + ":", error);
        return null;
      });
  }

  // Catch each endpoint independently so Promise.all can render successful counts too.
  Promise.all([
    fetchCount("users"),
    fetchCount("orders"),
    fetchCount("products")
  ]).then(function (counts) {
    var targets = ["user-count", "order-count", "product-count"];
    var hasFailure = counts.some(function (count) { return count === null; });

    counts.forEach(function (count, index) {
      var target = document.getElementById(targets[index]);
      target.classList.remove("skeleton", "skeleton-line");
      target.removeAttribute("aria-label");
      target.textContent = count === null ? "Unavailable" : String(count);
    });

    if (hasFailure) {
      document.getElementById("dashboard-warning").hidden = false;
    }
  });
})();
