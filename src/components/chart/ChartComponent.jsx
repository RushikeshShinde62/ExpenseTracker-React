import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function ChartComponent() {
  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  datasets: [
  {
    label: "Expenses",
    data: [2000, 3000, 4100, 2000, 3000, 2000, 4600],
    borderColor: "#4585de",
    backgroundColor: "#4585de",
    tension: 0, // straight line
    fill: false
  },
  {
    label: "Previous Week",
    data: [1500, 2400, 2200, 4100, 2000, 2900, 1200],
    borderColor: "#4585de",
    borderDash: [3, 3],
    backgroundColor: "#4585de",
    tension: 0, // straight line
    fill: false
  }
]

  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#666" }
      },
      y: {
        ticks: { color: "#666" }
      }
    }
  };

  return (
    <div className="w-[630px] h-[319px] border-2 border-[#e0d5ee] flex flex-col items-center justify-center">
  <div className="w-[80%] h-[70%]">
  <p className="-mt-5 text-[10px] font-medium text-[#4585de]">Expenses</p>
    <Line className="mt-3" data={data} options={options} />
  </div>
  <p className="text-center mt-3 text-[10px] font-medium text-[#4585de]">Week Days</p>
</div>

  );
}
