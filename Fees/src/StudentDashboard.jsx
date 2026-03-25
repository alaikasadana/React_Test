import { useState } from "react";

function StudentDashboard() {
  const [form, setForm] = useState({
    name: "",
    roll: "",
    month: "",
    amount: "",
    date: new Date().toISOString().split("T")[0],
  });

  const [invoice, setInvoice] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = JSON.parse(localStorage.getItem("payments")) || [];
    data.push(form);
    localStorage.setItem("payments", JSON.stringify(data));

    alert("Payment Successful");
    setInvoice(form);
  };

  return (
    <div className="w-[300px] mx-auto mt-12">
      <h2 className="text-lg font-semibold mb-4 text-center">
        Student Payment
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          className="block w-full mb-3 p-2 border border-black rounded"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Roll Number"
          className="block w-full mb-3 p-2 border border-black rounded"
          onChange={(e) => setForm({ ...form, roll: e.target.value })}
        />

        <input
          placeholder="Month"
          className="block w-full mb-3 p-2 border border-black rounded"
          onChange={(e) => setForm({ ...form, month: e.target.value })}
        />

        <input
          type="date"
          value={form.date}
          readOnly
          className="block w-full mb-3 p-2 border border-black rounded"
        />

        <input
          placeholder="Amount"
          className="block w-full mb-3 p-2 border border-black rounded"
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        <button className="w-full p-2 border border-black rounded bg-purple-500 text-white">
          Pay
        </button>
      </form>

      {invoice && (
        <div className="mt-5 border border-black p-3 rounded">
          <h3 className="font-semibold mb-2">Invoice</h3>
          <p>Name: {invoice.name}</p>
          <p>Roll: {invoice.roll}</p>
          <p>Month: {invoice.month}</p>
          <p>Date: {invoice.date}</p>
          <p>Amount: ₹{invoice.amount}</p>
        </div>
      )}
    </div>
  );
}

export default StudentDashboard;