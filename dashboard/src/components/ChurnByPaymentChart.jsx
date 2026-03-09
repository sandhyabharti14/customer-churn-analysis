import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function ChurnByPaymentChart({ labels = [], churned = [] }) {
  const data = {
    labels,
    datasets: [
      {
        label: "Churned Customers",
        data: churned,
        backgroundColor: "#E67E22",
        borderRadius: 6,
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
        ticks: { color: "#8892B0", font: { size: 10 }, maxRotation: 15 },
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
      <Bar data={data} options={options} />
    </div>
  );
}