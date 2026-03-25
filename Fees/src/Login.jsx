import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "student",
  });

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));

    if (
      form.role === "principal" &&
      form.email === "admin@gmail.com" &&
      form.password === "admin123"
    ) {
      navigate("/principal");
      return;
    }

    if (
      user &&
      form.email === user.email &&
      form.password === user.password
    ) {
      navigate("/student");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div style={{ width: "300px", margin: "auto", marginTop: "100px" }}>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <select
          className="block w-full mb-3 p-2 border rounded"
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="student">Student</option>
          <option value="principal">Principal</option>
        </select>

        <input
          type="email"
          placeholder="Email"
          className="block w-full mb-3 p-2 border rounded"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="block w-full mb-3 p-2 border rounded"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="w-full p-2 border rounded bg-green-500 text-white">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;