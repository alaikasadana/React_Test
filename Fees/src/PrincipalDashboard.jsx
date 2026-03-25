import { useEffect, useState } from "react";

function PrincipalDashboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const payments = JSON.parse(localStorage.getItem("payments")) || [];
    setData(payments);
  }, []);

  return (
    <div className="w-[80%] mx-auto mt-10">
      <h2 className="mb-5 text-xl font-semibold">All Payments</h2>

      <table className="w-full border border-black border-collapse">
        
        <thead>
          <tr>
            <th className="border border-black p-2">Name</th>
            <th className="border border-black p-2">Roll</th>
            <th className="border border-black p-2">Month</th>
            <th className="border border-black p-2">Date</th>
            <th className="border border-black p-2">Amount</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td className="border border-black p-2 text-center">
                {item.name}
              </td>
              <td className="border border-black p-2 text-center">
                {item.roll}
              </td>
              <td className="border border-black p-2 text-center">
                {item.month}
              </td>
              <td className="border border-black p-2 text-center">
                {item.date}
              </td>
              <td className="border border-black p-2 text-center">
                ₹{item.amount}
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default PrincipalDashboard;