$(function () {
  var apiUrl = "http://localhost:3003/tasks";
  var $list = $("#task-list");

  function getFilterParams(filter) {
    if (filter === "completed") return { completed: true };
    return filter === "all" ? {} : { priority: filter };
  }

  function renderTasks(tasks) {
    $list.empty();
    if (!tasks.length) {
      $("#task-status").text("No tasks match this filter.").removeClass("error");
      return;
    }
    $("#task-status").empty().removeClass("error");
    tasks.forEach(function (task) {
      var $row = $("<li>", { class: "task-row" + (task.completed ? " done" : "") });
      var $label = $("<label>", { class: "row" });
      $("<input>", {
        type: "checkbox",
        class: "task-checkbox",
        checked: task.completed,
        "aria-label": "Mark " + task.title + " completed"
      }).data("task", task).appendTo($label);
      $("<span>", { class: "task-title", text: task.title }).appendTo($label);
      $("<span>", { class: "badge", text: task.priority + " priority" }).appendTo($row);
      $row.prepend($label);
      $list.append($row);
    });
  }

  function loadTasks() {
    $("#task-status").text("Loading tasks...").removeClass("error");
    // JSON Server applies these query parameters, so each filter reloads only matching records.
    $.ajax({
      url: apiUrl,
      method: "GET",
      data: getFilterParams($("#task-filter").val()),
      dataType: "json"
    }).done(renderTasks).fail(function () {
      $list.empty();
      $("#task-status").addClass("error").text("Could not load tasks. Check that the Q3 JSON Server is running.");
    });
  }

  $("#task-filter").on("change", loadTasks);

  $list.on("change", ".task-checkbox", function () {
    var $checkbox = $(this);
    var task = $checkbox.data("task");
    var previousValue = task.completed;
    var nextValue = $checkbox.is(":checked");
    task.completed = nextValue;
    $checkbox.closest(".task-row").toggleClass("done", nextValue);
    $checkbox.prop("disabled", true);

    $.ajax({
      url: apiUrl + "/" + encodeURIComponent(task.id),
      method: "PATCH",
      contentType: "application/json",
      data: JSON.stringify({ completed: nextValue })
    }).done(function () {
      if ($("#task-filter").val() === "completed" && !nextValue) {
        $checkbox.closest(".task-row").remove();
      }
      $("#task-status").removeClass("error").text("Task updated.");
    }).fail(function () {
      task.completed = previousValue;
      $checkbox.prop("checked", previousValue);
      $checkbox.closest(".task-row").toggleClass("done", previousValue);
      $("#task-status").addClass("error").text("Could not save the task update. The previous value was restored.");
    }).always(function () {
      $checkbox.prop("disabled", false);
    });
  });

  loadTasks();
});
