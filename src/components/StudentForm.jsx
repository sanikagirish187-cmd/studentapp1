import { useState, useEffect } from "react";

const emptyForm = {
  name: "",
  rollNo: "",
  email: "",
  phone: "",
  course: "",
};

function StudentForm({ onSaveStudent, editingStudent, students }) {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingStudent) {
      setFormData(editingStudent);
    } else {
      setFormData(emptyForm);
    }
    setErrors({}); // clear old error messages
  }, [editingStudent]);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  // checks every box and returns a list of errors
  function validate() {
    const newErrors = {};

    if (formData.name.trim() === "") {
      newErrors.name = "Name is required";
    }

    if (formData.rollNo.trim() === "") {
      newErrors.rollNo = "Roll number is required";
    } else {
      // is this roll number already used by a different student?
      const duplicate = students.some(
        (s) =>
          s.rollNo.toLowerCase() === formData.rollNo.trim().toLowerCase() &&
          (!editingStudent || s.id !== editingStudent.id)
      );
      if (duplicate) {
        newErrors.rollNo = "This roll number already exists";
      }
    }

    if (formData.email.trim() === "") {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Enter a valid email (example: name@gmail.com)";
    }

    if (formData.phone.trim() === "") {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone number must be exactly 10 digits";
    }

    if (formData.course.trim() === "") {
      newErrors.course = "Course is required";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const foundErrors = validate();
    setErrors(foundErrors);

    // if there is any error, stop here and do not save
    if (Object.keys(foundErrors).length > 0) {
      return;
    }

    onSaveStudent(formData);
    setFormData(emptyForm);
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>{editingStudent ? "Edit Student" : "Register Student"}</h2>

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
      />
      {errors.name && <p className="error">{errors.name}</p>}

      <input
        type="text"
        name="rollNo"
        placeholder="Roll Number"
        value={formData.rollNo}
        onChange={handleChange}
      />
      {errors.rollNo && <p className="error">{errors.rollNo}</p>}

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />
      {errors.email && <p className="error">{errors.email}</p>}

      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={formData.phone}
        onChange={handleChange}
      />
      {errors.phone && <p className="error">{errors.phone}</p>}

      <input
        type="text"
        name="course"
        placeholder="Course"
        value={formData.course}
        onChange={handleChange}
      />
      {errors.course && <p className="error">{errors.course}</p>}

      <button type="submit">{editingStudent ? "Update" : "Register"}</button>
    </form>
  );
}

export default StudentForm;