import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";


const tables = [
  { id: 1 }, { id: 2 }, { id: 3 },
  { id: 4 }, { id: 5 }, { id: 6 },
  { id: 7 }, { id: 8 }, { id: 9 },
 
];

function Booking() {
  const [name, setName] = useState("");
  const [people, setPeople] = useState("");
  const [time, setTime] = useState("");
  const [selectedTable, setSelectedTable] = useState(null);
  const [bookedTables, setBookedTables] = useState([]);

  const navigate = useNavigate();

  // Load booked tables from localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("bookings")) || [];
    setBookedTables(data.map(b => b.table));
  }, []);

  const handleSubmit = () => {
    if (!name || !people || !time || !selectedTable) {
      alert("Fill all details");
      return;
    }

    const newBooking = {
      name,
      people,
      time,
      table: selectedTable
    };

    const oldBookings =
      JSON.parse(localStorage.getItem("bookings")) || [];

    const updatedBookings = [...oldBookings, newBooking];

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );

    navigate("/food");
  };

  return (
    <>
        <div className="w-full p-4 border-b flex   bg-black">
      <h1 className="text-lg font-semibold tracking-wide text-white">
        Euphoria
      </h1>
    </div>

      <div className="p-6 max-w-md mx-auto">
        <h1 className="text-xl font-bold mb-4">
          Table Booking
        </h1>

        <input
          type="text"
          placeholder="Your Name"
          className="border p-2 w-full mb-3"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="No. of People"
          className="border p-2 w-full mb-3"
          onChange={(e) => setPeople(e.target.value)}
        />

        <input
          type="time"
          className="border p-2 w-full mb-3"
          onChange={(e) => setTime(e.target.value)}
        />

        <h2 className="font-semibold mb-2">
          Available Tables
        </h2>

        <div className="grid grid-cols-3 gap-2">
          {tables.map((table) => {
            const isBooked = bookedTables.includes(table.id);

            return (
              <div
                key={table.id}
                onClick={() =>
                  !isBooked && setSelectedTable(table.id)
                }
                className={`p-3 border text-center cursor-pointer
                ${isBooked ? "bg-gray-300 cursor-not-allowed" : ""}
                ${selectedTable === table.id ? "bg-black text-white" : ""}
                `}
              >
                Table {table.id}
              </div>
            );
          })}
        </div>

        <button
          onClick={handleSubmit}
          className="mt-4 bg-black text-white px-4 py-2 w-full"
        >
          Continue to Food
        </button>
      </div>
    </>
  );
}

export default Booking;