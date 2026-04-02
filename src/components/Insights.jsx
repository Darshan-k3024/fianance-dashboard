function Insights({ data }) {
  const expenses = data.filter((t) => t.type === "expense");

  let max = 0;
  let category = "";

  expenses.forEach((item) => {
    if (item.amount > max) {
      max = item.amount;
      category = item.category;
    }
  });

  return (
    <div>
      <h2>Insights</h2>
      <p>Highest: {category} (₹{max})</p>
    </div>
  );
}

export default Insights;