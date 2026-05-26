import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function Dashboard({ data }) {
  if (!data) return <h2>No data available</h2>;

  const chartData = [
    { name: "Matched", value: data.skills.length },
    { name: "Missing", value: data.missing_skills.length },
  ];

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Resume Score: {data.score}%</h1>

      <PieChart width={400} height={400}>
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="name"
          outerRadius={120}
          fill="#8884d8"
          label
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>

      <h3>Skills Found:</h3>
      <ul>
        {data.skills.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      <h3>Missing Skills:</h3>
      <ul>
        {data.missing_skills.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>

      <h3>Suggestions:</h3>
      <ul>
        {data.suggestions.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;