import React, { useState } from "react";

const transactions = Array.from({ length: 15000 }, (_, i) => ({
  id: `TXN-${90000 + i}`,
  customer: `User_${i + 1}`,
  amount: 250 + ((i * 79) % 15000),
  status: ["Completed", "Pending", "Failed"][i % 3],
  method: ["UPI", "Credit Card", "Net Banking"][i % 3],
}));

const Dashboard = () => {
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredTxns =
    statusFilter === "All"
      ? transactions
      : transactions.filter((t) => t.status === statusFilter);

  const totalRevenue = filteredTxns.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold">Analytics Dashboard</h1>
          <p className="text-xs opacity-70">
            Heavy Route Chunk ({transactions.length} transactions processed)
          </p>
        </div>

        <div className="p-4 bg-base-200 rounded-lg">
          <p className="text-xs opacity-70">Filtered Volume</p>
          <p className="text-2xl font-bold text-green-500">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {["All", "Completed", "Pending", "Failed"].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`btn btn-sm ${statusFilter === st ? "btn-primary" : "btn-outline"}`}
          >
            {st}
          </button>
        ))}
      </div>

      <div className="overflow-x-auto max-h-96 border rounded-lg">
        <table className="table table-sm">
          <thead>
            <tr>
              <th>Txn ID</th>
              <th>Customer</th>
              <th>Method</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredTxns.slice(0, 60).map((txn) => (
              <tr key={txn.id}>
                <td className="font-mono">{txn.id}</td>
                <td>{txn.customer}</td>
                <td>{txn.method}</td>
                <td>₹{txn.amount}</td>
                <td>{txn.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;