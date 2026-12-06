function StudentList({ students, onAdd, onEdit, onDelete, onView }) {
  if (students.length === 0) {
    return (
      <section className="empty-state" aria-live="polite">
        <div className="empty-icon" aria-hidden="true">
          ✦
        </div>
        <h2>No students to show yet</h2>
        <p>Load your saved student records or add the first student.</p>
        <button className="button button-primary" onClick={onAdd}>
          Add a student
        </button>
      </section>
    );
  }

  return (
    <section className="card">
      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR CLASS</p>
          <h2>Student records</h2>
        </div>
        <span className="count-badge">
          {students.length} {students.length === 1 ? "student" : "students"}
        </span>
      </div>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Section</th>
              <th>Marks</th>
              <th>Grade</th>
              <th className="actions-heading">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td className="student-name">{student.name}</td>
                <td>{student.section}</td>
                <td>{student.marks}</td>
                <td>
                  <span className="grade-pill">{student.grade}</span>
                </td>
                <td>
                  <div className="row-actions">
                    <button
                      className="button button-small button-quiet"
                      onClick={() => onView(student)}
                    >
                      View
                    </button>
                    <button
                      className="button button-small button-quiet"
                      onClick={() => onEdit(student)}
                    >
                      Edit
                    </button>
                    <button
                      className="button button-small button-danger"
                      onClick={() => onDelete(student)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default StudentList;
