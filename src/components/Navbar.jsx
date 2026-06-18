import { FaVirus } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function MyNavbar() {
  return (
    <div className="flex items-center justify-between p-4 bg-white shadow-md">
      
      <div className="flex items-center gap-2">
        <FaVirus className="text-red-500 text-xl" />
        <span className="font-bold text-lg">COVID Dashboard</span>
      </div>

      <div className="flex gap-4">
        <Link to="/" className="hover:text-blue-500">
          Home
        </Link>

        <Link to="/states" className="hover:text-blue-500">
          States
        </Link>
      </div>
    </div>
  );
}