import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BulkUpload from "./pages/BulkUpload";
import CategoryPage from "./pages/CategoryPage";
import ProductDetails from "./pages/ProductDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ALL PAGES WITH NAVBAR + CATEGORY BAR */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Route>

        {/* PAGES WITHOUT NAVBAR */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/upload" element={<BulkUpload />} />

      </Routes>
    </BrowserRouter>
  );
}


