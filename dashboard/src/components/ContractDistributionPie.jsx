import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function ContractDistributionPie({ labels = [], values = [] }) {
  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: ["#E74C3C", "#27AE60", "#00E5FF"],
        borderColor: "#141836",
        borderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#8892B0",
          font: { size: 11 },
          padding: 16,
        },
      },
    },
  };

  return (
    <div style={{ height: "240px", width: "100%" }}>
      <Doughnut data={data} options={options} />
    </div>
  );
}