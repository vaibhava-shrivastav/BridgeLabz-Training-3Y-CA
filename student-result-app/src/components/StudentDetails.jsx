function StudentDetails({ student, onBack }) {
  return (
    <section className="card details-card">
      <button className="back-link" onClick={onBack}>
        <span aria-hidden="true">←</span> Back to students
      </button>
      <div className="details-title">
        <p className="eyebrow">STUDENT RESULT</p>
        <h2>{student.name}</h2>
        <p>Here is the complete result record.</p>
      </div>
      <dl className="details-grid">
        <div className="detail-item">
          <dt>Section</dt>
          <dd>{student.section}</dd>
        </div>
        <div className="detail-item">
          <dt>Marks</dt>
          <dd>{student.marks}</dd>
        </div>
        <div className="detail-item">
          <dt>Grade</dt>
          <dd>
            <span className="grade-pill">{student.grade}</span>
          </dd>
        </div>
        <div className="detail-item">
          <dt>Student ID</dt>
          <dd>{student.id}</dd>
        </div>
      </dl>
    </section>
  );
}

export default StudentDetails;
