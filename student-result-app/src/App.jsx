import { useState } from "react";
import StudentDetails from "./components/StudentDetails";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import {
  createStudent,
  deleteStudent,
  getStudents,
  updateStudent,
} from "./services/studentService";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleLoadStudents() {
    setIsLoading(true);
    setError("");

    try {
      const loadedStudents = await getStudents();
      setStudents(loadedStudents);
    } catch (requestError) {
      setError(
        `Could not load students. Make sure JSON Server is running. ${requestError.message}`
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleAdd() {
    setSelectedStudent(null);
    setError("");
    setMode("form");
  }

  function handleEdit(student) {
    setSelectedStudent(student);
    setError("");
    setMode("form");
  }

  function handleView(student) {
    setSelectedStudent(student);
    setError("");
    setMode("details");
  }

  async function handleSave(studentData) {
    setError("");

    try {
      if (selectedStudent) {
        await updateStudent(selectedStudent.id, studentData);
        window.alert("Student updated. Click “Load Students” to refresh the list.");
      } else {
        await createStudent(studentData);
        window.alert("Student added. Click “Load Students” to refresh the list.");
      }

      setSelectedStudent(null);
      setMode("list");
    } catch (requestError) {
      setError(`Could not save student. ${requestError.message}`);
    }
  }

  async function handleDelete(student) {
    const confirmed = window.confirm(
      `Delete ${student.name}'s record? This cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    setError("");
    try {
      await deleteStudent(student.id);
      window.alert("Student deleted. Click “Load Students” to refresh the list.");
    } catch (requestError) {
      setError(`Could not delete student. ${requestError.message}`);
    }
  }

  function handleCancel() {
    setSelectedStudent(null);
    setError("");
    setMode("list");
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a
          className="brand"
          href="/"
          onClick={(event) => {
            event.preventDefault();
            handleCancel();
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            S
          </span>
          <span>student<span className="brand-light">desk</span></span>
        </a>
        <span className="topbar-note">RESULTS MANAGEMENT</span>
      </header>

      <div className="content">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">CLASSROOM TOOLKIT <span> / </span> RESULTS</p>
            <h1>Student results,<br />all in one place.</h1>
            <p className="hero-description">
              Keep class records clear, current, and easy to find.
            </p>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-card">
              <div className="art-card-top"><span /><span /><span /></div>
              <div className="art-line art-line-long" />
              <div className="art-line art-line-short" />
              <div className="art-score">A<span>+</span></div>
            </div>
            <div className="art-sparkle sparkle-one">✦</div>
            <div className="art-sparkle sparkle-two">✦</div>
          </div>
        </section>

        <section className="workspace">
          <div className="workspace-toolbar">
            <div>
              <p className="eyebrow">OVERVIEW</p>
              <h2>{mode === "list" ? "Your students" : mode === "form" ? "Student record" : "Result details"}</h2>
            </div>
            {mode === "list" && (
              <div className="toolbar-actions">
                <button
                  className="button button-outline"
                  onClick={handleLoadStudents}
                  disabled={isLoading}
                >
                  {isLoading ? "Loading…" : "↻  Load students"}
                </button>
                <button className="button button-primary" onClick={handleAdd}>
                  <span aria-hidden="true">+</span> Add student
                </button>
              </div>
            )}
          </div>

          {error && (
            <div className="error-banner" role="alert">
              <span>{error}</span>
              <button
                className="error-close"
                aria-label="Dismiss error"
                onClick={() => setError("")}
              >
                ×
              </button>
            </div>
          )}

          {mode === "list" && (
            <StudentList
              students={students}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onView={handleView}
            />
          )}
          {mode === "form" && (
            <StudentForm
              key={selectedStudent ? selectedStudent.id : "new"}
              student={selectedStudent}
              onSubmit={handleSave}
              onCancel={handleCancel}
            />
          )}
          {mode === "details" && selectedStudent && (
            <StudentDetails student={selectedStudent} onBack={handleCancel} />
          )}

          {mode === "list" && (
            <p className="helper-note">
              Changes are saved to the server. Load students to refresh this list.
            </p>
          )}
        </section>
      </div>

      <footer className="footer">
        <span>STUDENT DESK</span>
        <span>Simple records. Better focus.</span>
      </footer>
    </main>
  );
}

export default App;
