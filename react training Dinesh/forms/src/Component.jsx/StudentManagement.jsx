import React, { useState } from 'react'

function StudentManagement() {

  const [data, setData] = useState({
    name: "",
    department: "",
    gender: "",
    skills: []
  })

  const [students, setStudents] = useState([])

  function handleChange(e) {
    const { name, value, type, checked } = e.target

    if (type === "checkbox") {
      if (checked) {
        setData({ ...data, skills: [...data.skills, value] })
      } else {
        setData({
          ...data,
          skills: data.skills.filter(skill => skill !== value)
        })
      }
    } else {
      setData({ ...data, [name]: value })
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    setStudents([...students, data])

    setData({
      name: "",
      department: "",
      gender: "",
      skills: []
    })
  }

  function handleDelete(index) {
    const filtered = students.filter((_, i) => i !== index)
    setStudents(filtered)
  }

  return (
    <div>
      <h3>Student Management</h3>

      <form onSubmit={handleSubmit}>
        <input
          type='text' name='name'placeholder='Name' value={data.name}onChange={handleChange}
        /><br /><br />

        <select
        name="department"value={data.department}onChange={handleChange}
        >
          <option value="">Select Department</option>
          <option value="Java">Java</option>
          <option value="Python">Python</option>
          <option value="MERN">MERN</option>
        </select><br /><br />

        <input
          type='radio'name='gender'value="Male"checked={data.gender === "Male"}onChange={handleChange}
        />
        <label>Male</label>

        <input
          type='radio'name='gender'value="Female" checked={data.gender === "Female"} onChange={handleChange}
        />
        <label>Female</label>

        <br /><br />

        <input
          type='checkbox'name='skills'value="Java Full Stack"checked={data.skills.includes("Java Full Stack")}onChange={handleChange}
        />
        <label>Java Full Stack</label>

        <input
          type='checkbox' name='skills'value="Python Full Stack"checked={data.skills.includes("Python Full Stack")}onChange={handleChange}
        />
        <label>Python Full Stack</label>

        <input
          type='checkbox'name='skills'value="MERN Stack"checked={data.skills.includes("MERN Stack")}onChange={handleChange}
        />
        <label>MERN Stack</label>

        <br /><br />

        <button type="submit">Submit</button>
      </form>

    {students.map((student, index) => (
        <div key={index}>
          <h4>Name: {student.name}</h4>
          <p>Department: {student.department}</p>
          <p>Gender: {student.gender}</p>
          <p>Skills: {student.skills.join(", ")}</p>
          <button onClick={() => handleDelete(index)}>Delete</button>
        </div>
      ))}

    </div>
  )
}

export default StudentManagement