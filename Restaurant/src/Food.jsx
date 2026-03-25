import { useState } from "react";


function Food() {
  const [food, setFood] = useState({
    main: "None",
    breads: "None",
    snacks: "None",
    beverages: "None",
  });

  const handleChange = (category, value) => {
    setFood({ ...food, [category]: value });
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
          Select Food
        </h1>

        {/* Main Course */}
        <div className="mb-4">
          <h2>Main Course</h2>
          <select
            className="border p-2 w-full"
            onChange={(e) =>
              handleChange("main", e.target.value)
            }
          >
            <option>None</option>
            <option>Paneer Butter Masala</option>
            <option>Chicken Curry</option>
            <option>Biryani</option>
          </select>
        </div>

        {/* Breads (NEW SECTION) */}
        <div className="mb-4">
          <h2>Breads</h2>
          <select
            className="border p-2 w-full"
            onChange={(e) =>
              handleChange("breads", e.target.value)
            }
          >
            <option>None</option>
            <option>Butter Naan</option>
            <option>Tandoori Roti</option>
            <option>Garlic Naan</option>
          </select>
        </div>

        {/* Snacks */}
        <div className="mb-4">
          <h2>Snacks</h2>
          <select
            className="border p-2 w-full"
            onChange={(e) =>
              handleChange("snacks", e.target.value)
            }
          >
            <option>None</option>
            <option>Samosa</option>
            <option>Fries</option>
            <option>Spring Roll</option>
          </select>
        </div>

        {/* Beverages (LAST) */}
        <div className="mb-4">
          <h2>Beverages</h2>
          <select
            className="border p-2 w-full"
            onChange={(e) =>
              handleChange("beverages", e.target.value)
            }
          >
            <option>None</option>
            <option>Cold Drink</option>
            <option>Coffee</option>
            <option>Juice</option>
          </select>
        </div>

        <button
          onClick={() => alert("Booking Confirmed!")}
          className="bg-black text-white px-4 py-2 w-full"
        >
          Confirm Booking
        </button>
      </div>
    </>
  );
}

export default Food;