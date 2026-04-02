import { useState, useEffect } from "react";
import data from "./data";
import DashboardCards from "./components/DashboardCards";
import Charts from "./components/Charts";
import Transactions from "./components/Transactions";
import Insights from "./components/Insights";
import RoleToggle from "./components/RoleToggle";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [role, setRole] = useState("viewer");

  useEffect(() => {
    const saved = localStorage.getItem("tx");
    setTransactions(saved ? JSON.parse(saved) : data);
  }, []);

  useEffect(() => {
    localStorage.setItem("tx", JSON.stringify(transactions));
  }, [transactions]);

  return (
    
    <div className="container" >
      <h1>Finance Dashboard 💰</h1>

      <RoleToggle role={role} setRole={setRole} />

      <DashboardCards data={transactions} />
      <Charts data={transactions} />
      <Transactions data={transactions} setData={setTransactions} role={role} />
      <Insights data={transactions} />
    </div>
  );
}

export default App;