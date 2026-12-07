
import { useState } from "react";
import "./App.css";

function App() {

  // Sample student records
  const initialStudents = [
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      course: "React JS"
    },
    {
      id: 2,
      name: "Priya Kumar",
      email: "priya@gmail.com",
      course: "Python"
    },
    {
      id: 3,
      name: "Arjun Rao",
      email: "arjun@gmail.com",
      course: "Full Stack"
    }
  ];

  // React state
  const [students, setStudents] = useState(initialStudents);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("React JS");

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  // Clear form
  const resetForm = () => {
    setName("");
    setEmail("");
    setCourse("React JS");
    setEditingId(null);
  };

  // CREATE and UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      alert("Please enter student name and email!");
      return;
    }

    if (editingId !== null) {

      // UPDATE student
      setStudents(
        students.map((student) =>
          student.id === editingId
            ? {
                ...student,
                name: name.trim(),
                email: email.trim(),
                course: course
              }
            : student
        )
      );

      alert("Student updated successfully!");

    } else {

      // CREATE student
      const newStudent = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        course: course
      };

      setStudents([newStudent, ...students]);

      alert("Student added successfully!");
    }

    resetForm();
  };

  // EDIT student
  const handleEdit = (student) => {
    setName(student.name);
    setEmail(student.email);
    setCourse(student.course);
    setEditingId(student.id);
  };

  // DELETE student
  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
      setStudents(
        students.filter((student) => student.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }
    }
  };

  // SEARCH students
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <div>
          <h1>🎓 Student Management</h1>
          <p>Manage your students in one place</p>
        </div>

        <span className="header-badge">REACT CRUD APP</span>
      </header>

      {/* Statistics */}
      <section className="stats">

        <div className="stat-card purple">
          <span>Total Students</span>
          <h2>{students.length}</h2>
          <p>Registered students</p>
        </div>

        <div className="stat-card blue">
          <span>React Students</span>
          <h2>
            {students.filter(s => s.course === "React JS").length}
          </h2>
          <p>Learning React JS</p>
        </div>

        <div className="stat-card green">
          <span>Other Courses</span>
          <h2>
            {students.filter(s => s.course !== "React JS").length}
          </h2>
          <p>Enrolled in other courses</p>
        </div>

      </section>

      {/* Main content */}
      <main className="main-content">

        {/* Student Form */}
        <section className="form-card">

          <h2>
            {editingId !== null
              ? "✏️ Update Student"
              : "➕ Add New Student"}
          </h2>

          <p className="form-description">
            Enter student details below.
          </p>

          <form onSubmit={handleSubmit}>

            <label>Student Name</label>
            <input
              type="text"
              placeholder="Enter student name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Select Course</label>
            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            >
              <option value="React JS">React JS</option>
              <option value="Python">Python</option>
              <option value="Full Stack">Full Stack</option>
              <option value="Java">Java</option>
              <option value="Data Analytics">Data Analytics</option>
            </select>

            <button type="submit" className="submit-btn">
              {editingId !== null
                ? "Update Student"
                : "Add Student"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="cancel-btn"
                onClick={resetForm}
              >
                Cancel Edit
              </button>
            )}

          </form>

        </section>

        {/* Student List */}
        <section className="list-card">

          <div className="list-heading">
            <div>
              <h2>👩‍🎓 Student Records</h2>
              <p>View and manage all students</p>
            </div>

            <span className="count-badge">
              {filteredStudents.length} Records
            </span>
          </div>

          <input
            type="text"
            className="search-box"
            placeholder="🔍 Search by name, email or course..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="student-list">

            {filteredStudents.length === 0 ? (

              <div className="empty-message">
                <h3>No students found!</h3>
                <p>Try another search or add a new student.</p>
              </div>

            ) : (

              filteredStudents.map((student) => (

                <div className="student-item" key={student.id}>

                  <div className="student-avatar">
                    {student.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="student-info">
                    <h3>{student.name}</h3>
                    <p>{student.email}</p>
                    <span className="course-badge">
                      {student.course}
                    </span>
                  </div>

                  <div className="actions">

                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(student)}
                    >
                      ✏️ Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(student.id)}
                    >
                      🗑️ Delete
                    </button>

                  </div>

                </div>

              ))

            )}

          </div>

        </section>

      </main>

      <footer>
        Made with ❤️ using React JS
      </footer>

    </div>
  );
}

export default App;
