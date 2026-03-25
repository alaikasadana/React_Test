

import {Routes, Route } from "react-router-dom";
import Signup from "./Signup";
import Login from "./Login";
import StudentDashboard from "./StudentDashboard";
import PrincipalDashboard from "./PrincipalDashboard";

function App() {
  return (

      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/principal" element={<PrincipalDashboard />} />
      </Routes>

  );
}

export default App;