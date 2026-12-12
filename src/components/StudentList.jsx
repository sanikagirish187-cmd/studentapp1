import StudentItem from "./StudentItem";

function StudentList({ students, onDelete, onEdit }) {
  if (students.length === 0) {
    return <p>No students yet</p>;
  }

  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentItem
          key={student.id}
          student={student}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}

export default StudentList;