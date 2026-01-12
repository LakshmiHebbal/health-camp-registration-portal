import { useState } from "react";

function Register() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    camp: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = () => {
    const data = JSON.parse(localStorage.getItem("participants")) || [];
    data.push(form);
    localStorage.setItem("participants", JSON.stringify(data));
    alert("Registration Successful");
  };

  return (
    <div className="card">
      <h2>Health Camp Registration</h2>

      <input name="name" placeholder="Full Name" onChange={handleChange} />
      <input name="age" placeholder="Age" onChange={handleChange} />

      <select name="gender" onChange={handleChange}>
        <option>Select Gender</option>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>

      <select name="camp" onChange={handleChange}>
        <option>Select Camp</option>
        <option>General Wellness</option>
        <option>Yoga & Mental Health</option>
        <option>Nutrition Awareness</option>
        <option>Senior Citizen Health</option>
      </select>

      <button onClick={submitForm}>Register</button>
    </div>
  );
}

export default Register;
