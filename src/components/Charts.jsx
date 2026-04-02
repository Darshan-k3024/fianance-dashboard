import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis } from "recharts";

function Charts({ data }) {
  const expense = data.filter((t) => t.type === "expense");

  const map = {};
  expense.forEach((item) => {
    map[item.category] = (map[item.category] || 0) + item.amount;
  });

  const pieData = Object.keys(map).map((key) => ({
    name: key,
    value: map[key]
  }));

  return (
    <div className="charts">
      <PieChart width={350} height={350}>
        <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={100}>
          {pieData.map((_, i) => <Cell key={i} />)}
        </Pie>
      </PieChart>

      <LineChart width={500} height={500} data={data}>
        <XAxis dataKey="date" />
        <YAxis />
        <Line dataKey="amount" />
      </LineChart>
    </div>
  );
}

export default Charts;