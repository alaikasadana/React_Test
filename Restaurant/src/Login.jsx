import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";


function Login() {
  const [form, setForm] = useState({
    name: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleLogin = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    
    if (form.name === "owner" && form.password === "1234") {
      alert("Owner Login");
      navigate("/admin");
      return;
    }

  
    if (
      storedUser &&
      form.name === storedUser.name &&
      form.password === storedUser.password
    ) {
      alert("User Login");
      navigate("/booking");
    } else {
      alert("Invalid ");
    }
  };

  return (
    <>


      <div className="p-6 max-w-md mx-auto">
        <h1 className="text-xl font-bold mb-4">Login</h1>

        <input
          type="text"
          placeholder="Name"
          className="border p-2 w-full mb-3"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <button
          onClick={handleLogin}
          className="bg-black text-white px-4 py-2 w-full"
        >
          Login
        </button>

        <p className="mt-3 text-sm">
          New user?{" "}
          <Link to="/sign" className="underline">
            Signup
          </Link>
        </p>
      </div>
    </>
  );
}

export default Login;