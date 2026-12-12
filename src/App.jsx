import { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import SearchBar from "./components/SearchBar";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editingStudent, setEditingStudent] = useState(null);

  function saveStudent(student) {
    if (editingStudent) {
      setStudents(
        students.map((s) =>
          s.id === editingStudent.id ? { ...student, id: editingStudent.id } : s
        )
      );
      setEditingStudent(null);
    } else {
      const newStudent = { ...student, id: Date.now() };
      setStudents([...students, newStudent]);
    }
  }

  function deleteStudent(id) {
    setStudents(students.filter((s) => s.id !== id));
    if (editingStudent && editingStudent.id === id) {
      setEditingStudent(null);
    }
  }

  function editStudent(student) {
    setEditingStudent(student);
  }

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Student Registration App</h1>
      <StudentForm
        onSaveStudent={saveStudent}
        editingStudent={editingStudent}
        students={students}
      />

      <h2>All Students ({filteredStudents.length})</h2>
      <div className="search-area">
        <SearchBar search={search} onSearchChange={setSearch} />
      </div>

      <StudentList
        students={filteredStudents}
        onDelete={deleteStudent}
        onEdit={editStudent}
      />
    </div>
  );
}

export default App;