import { useEffect, useState } from "react";
import { getUSData } from "../services/api";
import { Card } from "flowbite-react";
import { FaVirus, FaSkull } from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Home() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getUSData()
      .then((res) => {
        setTimeout(() => {
          setData(res);
          setLoading(false);
        }, 2000);
      })
      .catch((err) => {
        setTimeout(() => {
          setError("Gagal mengambil data");
          setLoading(false);
        }, 2000);
      });
  }, []);

  const latest = data[0];
  const chartData = data
  .slice(0, 30)
  .map((item) => ({
    date: item.date.toString().slice(4),
    cases: item.positiveIncrease,
  }))
  .reverse();

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen gap-4">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-200 border-t-red-500"></div>
        <p className="text-gray-600 text-lg font-medium">
          Loading data...
        </p>
      </div>
    );
  }
  
  if (error) {
    return <p className="p-5 text-red-500">{error}</p>;
  }
  return (
    <div className="p-5 bg-white-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">COVID Dashboard</h1>
      

      <div className="grid md:grid-cols-2 gap-4">
        
        {/* Total Positif */}
        {latest && (
          <Card className="shadow-lg hover:scale-105 transition duration-300">
            <div className="flex items-center gap-3">
              <FaVirus className="text-red-500 text-3xl" />
              <div>
                <h2 className="text-lg font-semibold">Total Positif</h2>
                <p className="text-2xl font-bold">
                  {latest.positive?.toLocaleString()}
                </p>
              </div>
            </div>
          </Card>
        )}
        <div className="mt-10">
  <h2 className="text-xl font-bold mb-4">Grafik Kasus Harian</h2>

  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={chartData}>
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Line
        type="monotone"
        dataKey="cases"
        stroke="#ef4444"
        strokeWidth={2}
      />
    </LineChart>
  </ResponsiveContainer>
</div>

        {/* Total Meninggal */}
        {latest && (
          <Card className="shadow-lg hover:scale-105 transition">
            <div className="flex items-center gap-3">
              <FaSkull className="text-gray-700 text-3xl" />
              <div>
                <h2 className="text-lg font-semibold">Total Meninggal</h2>
                <p className="text-2xl font-bold">
                  {latest.death?.toLocaleString()}
                </p>
              </div>
            </div>
          </Card>
        )}

      </div>
    </div>
  );
}