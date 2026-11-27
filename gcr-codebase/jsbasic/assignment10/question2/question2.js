(function () {
  var apiUrl = "http://localhost:3002/employees";
  function showError(message) {
    var status = document.getElementById("employee-status");
    status.className = "status error";
    status.textContent = message;
  }

  function makeRow(employee) {
    var item = document.createElement("li");
    item.className = "employee-row";
    item.dataset.employeeId = employee.id;

    var name = document.createElement("span");
    name.className = "employee-name";
    name.textContent = employee.name;
    var statusBadge = document.createElement("span");
    statusBadge.className = "badge " + employee.status;
    statusBadge.textContent = employee.status;
    var toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "status-toggle";
    toggle.textContent = employee.status === "active" ? "Set inactive" : "Set active";
    toggle.setAttribute("aria-label", "Change " + employee.name + " status");
    toggle.addEventListener("click", function () {
      updateStatus(employee, statusBadge, toggle);
    });

    item.append(name, statusBadge, toggle);
    return item;
  }

  function updateStatus(employee, badge, button) {
    var previousStatus = employee.status;
    var nextStatus = previousStatus === "active" ? "inactive" : "active";
    var message = document.getElementById("employee-status");

    // Update the row immediately, then roll back if the PATCH fails.
    employee.status = nextStatus;
    badge.className = "badge " + nextStatus;
    badge.textContent = nextStatus;
    button.textContent = nextStatus === "active" ? "Set inactive" : "Set active";
    button.disabled = true;
    message.className = "status";
    message.textContent = "";

    var xhr = new XMLHttpRequest();
    xhr.open("PATCH", apiUrl + "/" + encodeURIComponent(employee.id));
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.onload = function () {
      button.disabled = false;
      if (xhr.status < 200 || xhr.status >= 300) {
        employee.status = previousStatus;
        badge.className = "badge " + previousStatus;
        badge.textContent = previousStatus;
        button.textContent = previousStatus === "active" ? "Set inactive" : "Set active";
        showError("Could not save " + employee.name + "'s status. The previous status was restored.");
        return;
      }
      message.className = "status success";
      message.textContent = employee.name + " is now " + nextStatus + ".";
    };
    xhr.onerror = function () {
      button.disabled = false;
      employee.status = previousStatus;
      badge.className = "badge " + previousStatus;
      badge.textContent = previousStatus;
      button.textContent = previousStatus === "active" ? "Set inactive" : "Set active";
      showError("Network error while saving status. The previous status was restored.");
    };
    xhr.send(JSON.stringify({ status: nextStatus }));
  }

  var xhr = new XMLHttpRequest();
  xhr.open("GET", apiUrl);
  xhr.onload = function () {
    var status = document.getElementById("employee-status");
    if (xhr.status < 200 || xhr.status >= 300) {
      showError("Could not load employees. Check that the Q2 JSON Server is running.");
      return;
    }

    var employees;
    try {
      employees = JSON.parse(xhr.responseText);
    } catch (error) {
      showError("The employee response was not valid JSON.");
      return;
    }
    if (!Array.isArray(employees)) {
      showError("The employee response must be a list.");
      return;
    }
    var list = document.getElementById("employee-list");
    list.replaceChildren();
    employees.forEach(function (employee) {
      list.appendChild(makeRow(employee));
    });
    status.className = "status";
    status.textContent = employees.length ? "" : "No employees found.";
  };
  xhr.onerror = function () {
    showError("Could not connect to the Q2 JSON Server.");
  };
  xhr.send();
})();
