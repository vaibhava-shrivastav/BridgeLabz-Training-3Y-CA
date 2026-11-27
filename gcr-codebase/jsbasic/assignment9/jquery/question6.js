$(function () {
  var notificationsEnabled = false;
  var $status = $("#subscription-status");
  $(".topic-toggle").prop("disabled", true);

  function showMessage(message) {
    // Replace the previous status with a fresh, accessible success message.
    $("<p>", { class: "success-message", role: "status", text: message })
      .appendTo("#action-message").delay(2500).fadeOut(250, function () { $(this).remove(); });
  }

  function topicClickHandler() {
    if (!notificationsEnabled) return;
    var enabled = !$(this).hasClass("selected");
    $(this).toggleClass("selected", enabled)
      .attr("aria-pressed", enabled)
      .text(enabled ? "Enabled" : "Enable");
    showMessage($(this).closest("li").children("span").first().text() +
      (enabled ? " notifications enabled." : " notifications disabled."));
  }

  // Bind topic actions on each row so a removed row can detach its own namespaced handlers.
  $("#topic-list li").each(function () {
    $(this).on("click.topicSubscription", ".topic-toggle", topicClickHandler);
  });

  $("#subscribe").on("click", function () {
    notificationsEnabled = true;
    $(".topic-toggle").prop("disabled", false);
    $status.text("Notifications are on.").removeClass("error-message");
    showMessage("You are subscribed to notifications.");
  });

  $("#unsubscribe").on("click", function () {
    notificationsEnabled = false;
    $(".topic-toggle").removeClass("selected").attr("aria-pressed", "false")
      .text("Enable").prop("disabled", true);
    $status.text("Notifications are currently off.");
    showMessage("You have unsubscribed from notifications.");
  });

  $("#topic-form").on("submit", function (event) {
    event.preventDefault();
    var topic = $("#topic-name").val().trim();
    if (!topic) return;
    var $row = $("<li>").append($("<span>").text(topic));
    var $actions = $("<span>", { class: "topic-actions" });
    $actions.append($("<button>", {
      class: "topic-toggle secondary",
      type: "button",
      text: "Enable",
      "aria-pressed": "false",
      disabled: !notificationsEnabled
    }));
    $actions.append($("<button>", { class: "remove-topic secondary", type: "button", text: "Remove" }));
    $row.append($actions).on("click.topicSubscription", ".topic-toggle", topicClickHandler);
    $("#topic-list").append($row);
    this.reset();
    showMessage("Added the " + topic + " topic.");
  });

  $("#topic-list").on("click", ".remove-topic", function () {
    var $row = $(this).closest("li");
    var topic = $row.children("span").first().text();
    $row.off(".topicSubscription").remove();
    showMessage("Removed the " + topic + " topic.");
  });
});
