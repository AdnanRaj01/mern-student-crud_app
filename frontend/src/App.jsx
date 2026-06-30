import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await axios.get(
      "http://localhost:5000/students"
    );

    setStudents(res.data);
  };

  const addStudent = async () => {

    await axios.post(
      "http://localhost:5000/students",
      {
        name,
        age
      }
    );

    fetchStudents();

    setName("");
    setAge("");
  };

   const editStudent = (student) => {
  setName(student.name);
  setAge(student.age);
  setEditId(student._id);
};

 const updateStudent = async () => {

  await axios.put(
    `http://localhost:5000/students/${editId}`,
    {
      name,
      age
    }
  );

  fetchStudents();

  setName("");
  setAge("");
  setEditId(null);
};

  const deleteStudent = async (id) => {

    await axios.delete(
      `http://localhost:5000/students/${id}`
    );

    fetchStudents();
  };

  return (
    <div>

      <h1>Student App</h1>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      {
  editId ? (
    <button onClick={updateStudent}>
      Update Student
    </button>
  ) : (
    <button onClick={addStudent}>
      Add Student
    </button>
  )
}

      <hr />

      {students.map((student) => (
        <div key={student._id}>

          <h3>
            {student.name} - {student.age}
          </h3>

          <button
               onClick={() => editStudent(student)}>
                      Edit
          </button>

          <button
            onClick={() => deleteStudent(student._id)}
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default App;