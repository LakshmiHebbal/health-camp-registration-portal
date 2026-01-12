import { useState } from "react";

function Login({ setIsLoggedIn }) {
  const [user, setUser] = useState("");
  const [role, setRole] = useState("");

  const handleLogin = () => {
    if (user.trim() !== "" && role !== "") {
      sessionStorage.setItem("loggedUser", user);
      sessionStorage.setItem("role", role);
      setIsLoggedIn(true);
    } else {
      alert("Please enter name and select role");
    }
  };

  return (
    <div className="card">
      <h2>User Login</h2>

      <input
        type="text"
        placeholder="Enter your name"
        onChange={(e) => setUser(e.target.value)}
      />

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="">Select Role</option>
        <option value="user">Public User</option>
        <option value="organizer">Camp Organizer</option>
      </select>

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
