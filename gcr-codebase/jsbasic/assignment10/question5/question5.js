(function () {
  var apiUrl = "http://localhost:3005/timetable";
  var select = document.getElementById("day-select");
  var list = document.getElementById("timetable-list");
  var status = document.getElementById("timetable-status");

  function loadDay(day) {
    status.className = "status";
    status.textContent = "Loading " + day + "'s timetable...";
    list.replaceChildren();

    // Encode the selected day as the JSON Server query parameter.
    fetch(apiUrl + "?day=" + encodeURIComponent(day))
      .then(function (response) {
        if (!response.ok) throw new Error("Timetable request failed with " + response.status);
        return response.json();
      })
      .then(function (classes) {
        if (!Array.isArray(classes)) throw new Error("Timetable response was not a list");
        if (!classes.length) {
          status.className = "status";
          status.textContent = "No classes today.";
          return;
        }

        status.textContent = "";
        classes.forEach(function (course) {
          var row = document.createElement("li");
          row.className = "class-row";
          var subject = document.createElement("span");
          subject.className = "class-subject";
          subject.textContent = course.subject;
          var faculty = document.createElement("span");
          faculty.textContent = course.faculty;
          var time = document.createElement("span");
          time.textContent = course.time;
          row.append(subject, faculty, time);
          list.appendChild(row);
        });
      })
      .catch(function (error) {
        console.error("Could not load timetable:", error);
        status.className = "status error";
        status.textContent = "Could not load the timetable. Check that the Q5 JSON Server is running.";
      });
  }

  select.addEventListener("change", function () {
    loadDay(select.value);
  });
  loadDay(select.value);
})();
