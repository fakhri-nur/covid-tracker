import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import States from "./pages/States";
import DetailState from "./pages/DetailState";
import MyNavbar from "./components/Navbar";

export default function App() {
  return (
    <BrowserRouter>
      <MyNavbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/states" element={<States />} />
        <Route path="/states/:id" element={<DetailState />} />
      </Routes>
    </BrowserRouter>
  );
}