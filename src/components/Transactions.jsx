import { useState } from "react";

function Transactions({ data, setData, role }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = data.filter((item) => {
    const matchSearch = item.category.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || item.type === filter;
    return matchSearch && matchFilter;
  });

  const addTransaction = () => {
    const newItem = {
      id: Date.now(),
      date: "2026-04-05",
      amount: 400,
      category: "Shopping",
      type: "expense"
    };
    setData([...data, newItem]);
  };

  return (
    <div>
      <h2>Transactions</h2>

      <input placeholder="Search..." onChange={(e) => setSearch(e.target.value)} />

      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {role === "admin" && <button onClick={addTransaction}>Add</button>}

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {filtered.length === 0 ? (
            <tr><td colSpan="4">No data 🚫</td></tr>
          ) : (
            filtered.map((item) => (
              <tr key={item.id}>
                <td>{item.date}</td>
                <td>₹{item.amount}</td>
                <td>{item.category}</td>
                <td>{item.type}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Transactions;