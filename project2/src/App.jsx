import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";

export default function App() {
  const [search, setSearch] = useState("");

  return (
    <BrowserRouter>
      <Navbar onSearch={setSearch} />

      <Routes>
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/login" element={<h1>Login Page</h1>} />
        <Route path="/cart" element={<h1>Cart Page</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

