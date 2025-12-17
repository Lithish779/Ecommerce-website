import { Routes, Route } from "react-router-dom";
import Home from "./pagess/Home";
import Login from "./pagess/Login";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}
