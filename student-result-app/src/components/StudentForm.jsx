import { useState } from "react";

function StudentForm({ student, onSubmit, onCancel }) {
  const [name, setName] = useState(student ? student.name : "");
  const [section, setSection] = useState(student ? student.section : "");
  const [marks, setMarks] = useState(
    student ? String(student.marks) : ""
  );
  const [grade, setGrade] = useState(student ? student.grade : "");

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      name: name.trim(),
      section: section.trim(),
      marks: Number(marks),
      grade: grade.trim(),
    });
  }

  return (
    <section className="card form-card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{student ? "MAKE A CHANGE" : "NEW RECORD"}</p>
          <h2>{student ? "Edit student" : "Add a student"}</h2>
        </div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <label className="field">
            <span>Student name</span>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Alex Morgan"
              maxLength="80"
              required
            />
          </label>
          <label className="field">
            <span>Section</span>
            <input
              type="text"
              value={section}
              onChange={(event) => setSection(event.target.value)}
              placeholder="e.g. 3A"
              maxLength="20"
              required
            />
          </label>
          <label className="field">
            <span>Marks</span>
            <input
              type="number"
              value={marks}
              onChange={(event) => setMarks(event.target.value)}
              placeholder="0–100"
              min="0"
              max="100"
              step="any"
              required
            />
          </label>
          <label className="field">
            <span>Grade</span>
            <input
              type="text"
              value={grade}
              onChange={(event) => setGrade(event.target.value)}
              placeholder="e.g. A"
              maxLength="10"
              required
            />
          </label>
        </div>
        <div className="form-actions">
          <button className="button button-quiet" type="button" onClick={onCancel}>
            Cancel
          </button>
          <button className="button button-primary" type="submit">
            {student ? "Save changes" : "Save student"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default StudentForm;
