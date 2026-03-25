import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Sign() {
  const [form, setForm] = useState({
    name: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSignup = () => {
    if (!form.name || !form.password) {
      alert("Fill all fields");
      return;
    }

    localStorage.setItem("user", JSON.stringify(form));

    alert("Signup successful!");
    navigate("/");
  };

  return (
    <>


      <div className="p-6 max-w-md mx-auto">
        <h1 className="text-xl font-bold mb-4">Signup</h1>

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
          onClick={handleSignup}
          className="bg-black text-white px-4 py-2 w-full"
        >
          Signup
        </button>
      </div>
    </>
  );
}

export default Sign;