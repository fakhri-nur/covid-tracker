import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getStatesData } from "../services/api";
import { Link } from "react-router-dom";

<Link to="/states" className="text-blue-500 underline">
  ← Kembali
</Link>
export default function DetailState() {
  const { id } = useParams();
  const [stateData, setStateData] = useState(null);

  useEffect(() => {
    getStatesData().then((res) => {
      const found = res.find((item) => item.state === id);
      setStateData(found);
    });
  }, [id]);

  return (
    <div className="p-5">
      <Link to="/states" className="text-blue-500 underline">
  ← Kembali
</Link>
      <h1 className="text-2xl font-bold mb-4">
        Detail State: {id}
      </h1>

      {stateData && (
        <div className="space-y-2">
          <p>Positif: {stateData.positive?.toLocaleString()}</p>
          <p>Meninggal: {stateData.death?.toLocaleString()}</p>
          <p>Dirawat: {stateData.hospitalizedCurrently ?? "-"}</p>
        </div>
      )}
    </div>
  );
}