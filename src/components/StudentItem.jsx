function StudentItem({ student, onDelete, onEdit }) {
  return (
    <div className="student-card">
      <h3>{student.name}</h3>
      <p>Roll No: {student.rollNo}</p>
      <p>Email: {student.email}</p>
      <p>Phone: {student.phone}</p>
      <p>Course: {student.course}</p>

      <button onClick={() => onEdit(student)}>Edit</button>
      <button onClick={() => onDelete(student.id)}>Delete</button>
    </div>
  );
}

export default StudentItem;