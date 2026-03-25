import { useEffect, useState } from "react";


function ShowBooking() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("bookings")) || [];
    setBookings(data);
  }, []);

  return (
    <>

      <div className="p-6 max-w-md mx-auto">
        <h1 className="text-xl font-bold mb-4">
          All Bookings
        </h1>

        {bookings.length === 0 ? (
          <p>No bookings yet</p>
        ) : (
          bookings.map((b, index) => (
            <div
              key={index}
              className="border p-3 mb-2"
            >
              <p><b>Name:</b> {b.name}</p>
              <p><b>People:</b> {b.people}</p>
              <p><b>Time:</b> {b.time}</p>
              <p><b>Table:</b> {b.table}</p>
            </div>
          ))
        )}
      </div>
    </>
  );
}

export default ShowBooking;