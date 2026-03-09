import {
  Chart as ChartJS,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(BarController, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function ChurnByContractChart({ labels = [], churned = [], retained = [] }) {
  const data = {
    labels,
    datasets: [
      {
        label: "Churned",
        data: churned,
        backgroundColor: "#E74C3C",
        borderRadius: 6,
      },
      {
        label: "Retained",
        data: retained,
        backgroundColor: "#27AE60",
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
      <Bar data={data} options={options} />
    </div>
  );
}