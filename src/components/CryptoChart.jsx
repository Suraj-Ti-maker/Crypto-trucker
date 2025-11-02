import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function CryptoChart({ coinId }) {
  const [chartData, setChartData] = useState([]);

  const fetchChart = async () => {
    const res = await fetch(
      `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=usd&days=7`
    );
    const data = await res.json();

    const formatted = data.prices.map((p) => ({
      time: new Date(p[0]).toLocaleDateString(),
      price: p[1],
    }));

    setChartData(formatted);
  };

  useEffect(() => {
    fetchChart();
  }, [coinId]);

  return (
    <div className="chart-box">
      <h2>📊 7-Day Price Chart</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <XAxis dataKey="time" />
          <YAxis domain={["auto", "auto"]} />
          <Tooltip />
          <Line type="monotone" dataKey="price" dot={false} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CryptoChart;
