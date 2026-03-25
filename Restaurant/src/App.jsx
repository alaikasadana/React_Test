
import {  Routes, Route } from "react-router-dom";
import Booking from "./Booking";
import Food from "./Food";
import Sign from "./Sign";
import Login from "./Login";
import ShowBooking from "./Showbooking";



function App() {
  return (

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/sign" element={<Sign />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/food" element={<Food />} />
        <Route path="/admin" element={<ShowBooking />} />
      </Routes>

  );
}

export default App;