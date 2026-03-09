import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend, Filler);

export default function TenureChurnLine({ labels = [], values = [] }) {
  const data = {
    labels,
    datasets: [
      {
        label: "Churned Customers",
        data: values,
        borderColor: "#00E5FF",
        backgroundColor: "rgba(0, 229, 255, 0.1)",
        pointBackgroundColor: "#00E5FF",
        pointRadius: 5,
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: "#8892B0", font: { size: 11 } },
      },
    },
    scales: {
      x: {
        ticks: { color: "#8892B0", font: { size: 11 } },
        grid: { color: "#1E2454" },
      },
      y: {
        beginAtZero: true,
        ticks: { color: "#8892B0", font: { size: 11 } },
        grid: { color: "#1E2454" },
      },
    },
  };

  return (
    <div style={{ height: "240px", width: "100%" }}>
      <Line data={data} options={options} />
    </div>
  );
}