import { useEffect, useState } from "react";
import { getStatesData } from "../services/api";
import { Link } from "react-router-dom";

export default function States() {
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const filteredStates = states.filter((item) =>
    item.state.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    getStatesData()
      .then((res) => {
        setTimeout(() => {
          setStates(res);
          setLoading(false);
        }, 2000); // delay 2 detik
      })
      .catch(() => {
        setTimeout(() => {
          setError("Gagal ambil data state");
          setLoading(false);
        }, 2000);
      });
  }, []);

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
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">Data per State</h1>

      <input
        type="text"
        placeholder="Cari state..."
        className="border p-2 mb-4 w-full"
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>Jumlah Data: {filteredStates.length}</p>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2 border">State</th>
              <th className="p-2 border">Positif</th>
              <th className="p-2 border">Meninggal</th>
              <th className="p-2 border">Dirawat</th>
            </tr>
          </thead>

          <tbody>
            {filteredStates.map((item) => (
              <tr key={item.state} className="hover:bg-gray-100">
                <td className="p-2 border text-blue-500 underline">
                  <Link to={`/states/${item.state}`}>
                    {item.state}
                  </Link>
                </td>
                <td className="p-2 border">
                  {item.positive?.toLocaleString()}
                </td>
                <td className="p-2 border">
                  {item.death?.toLocaleString()}
                </td>
                <td className="p-2 border">
                  {item.hospitalizedCurrently ?? "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}