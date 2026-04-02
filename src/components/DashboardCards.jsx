function DashboardCards({ data }) {
  let income = 0;
  let expense = 0;

  data.forEach((item) => {
    if (item.type === "income") income += item.amount;
    else expense += item.amount;
  });

  return (
    <div className="cards">
      <div className="card">Balance: ₹{income - expense}</div>
      <div className="card">Income: ₹{income}</div>
      <div className="card">Expense: ₹{expense}</div>
    </div>
  );
}

export default DashboardCards;