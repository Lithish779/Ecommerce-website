import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";
import { API } from "../pages/api.jsx";
import CartContext from "../context/CartContext.jsx";   // ✅ IMPORT CART CONTEXT

export default function Navbar() {
  const navigate = useNavigate();

  const [searchValue, setSearchValue] = useState("");
  const [results, setResults] = useState([]);

  // USER STATE
  const [username, setUsername] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // CART CONTEXT FUNCTIONS
  const { clearCart } = useContext(CartContext);   // ✅ GET clearCart()

  // Load username on page load
  useEffect(() => {
    const stored = localStorage.getItem("username");
    if (stored) setUsername(stored);
  }, []);

  // Logout system
  const handleLogout = () => {
    // Clear cart context + storage
    clearCart();                                          // ✅ RESET CART STATE
    localStorage.removeItem("cart");                      // ✅ RESET CART SAVED DATA

    // Clear user auth
    localStorage.removeItem("username");
    localStorage.removeItem("token");

    // Reset UI
    setUsername(null);
    setMenuOpen(false);

    // Redirect to login
    navigate("/");
  };

  // Search function
  const handleSearch = async (value) => {
    setSearchValue(value);
    if (!value.trim()) return setResults([]);

    try {
      const res = await API.get(`/products/search/${value}`);
      setResults(res.data);
    } catch (err) {
      console.log("Search Error:", err);
    }
  };

  return (
    <div className="sticky top-0 z-50 bg-white shadow-md">

      {/* ROW 1: LOGO + SEARCH + USER + CART */}
      <div className="flex items-center justify-between px-4 py-3 mx-auto max-w-7xl">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-bold text-purple-600">
          L-K SHOPSITE
        </Link>

        {/* SEARCH BAR */}
        <div className="relative w-1/2">
          <div className="flex items-center px-4 py-2 bg-gray-100 rounded-full">
            <FaSearch className="text-gray-500" />
            <input
              type="text"
              value={searchValue}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search for products..."
              className="w-full ml-2 bg-transparent outline-none"
            />
          </div>

          {results.length > 0 && (
            <div className="absolute z-50 w-full mt-2 overflow-y-auto bg-white rounded shadow-lg max-h-60">
              {results.map((item) => (
                <Link
                  to={`/product/${item._id}`}
                  key={item._id}
                  className="block px-4 py-2 border-b hover:bg-gray-100"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* LOGIN OR USER SECTION */}
        <div className="flex items-center gap-6 text-lg">
          {username ? (
            <div className="relative">
              <span
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 font-semibold cursor-pointer"
              >
                👤 {username} ▼
              </span>

              {menuOpen && (
                <div className="absolute right-0 p-2 mt-2 bg-white border rounded shadow w-28">
                  <p
                    onClick={handleLogout}
                    className="px-2 py-1 font-medium text-red-600 rounded cursor-pointer hover:bg-gray-100"
                  >
                    Logout
                  </p>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-2">
              <FaUser /> Login
            </Link>
          )}

          {/* CART */}
          <Link to="/cart" className="flex items-center gap-2">
            <FaShoppingCart /> Cart
          </Link>
        </div>
      </div>

      {/* ROW 2: CATEGORY BAR */}
      <div className="bg-white border-t">
        <div className="flex gap-8 px-4 py-3 mx-auto overflow-x-auto font-medium text-gray-700 max-w-7xl whitespace-nowrap">
          <Link to="/category/whats-new">What's New</Link>
          <Link to="/category/makeup">Makeup</Link>
          <Link to="/category/skin">Skin</Link>
          <Link to="/category/hair">Hair</Link>
          <Link to="/category/fragrance">Fragrance</Link>
          <Link to="/category/men">Men</Link>
          <Link to="/category/bath-body">Bath & Body</Link>
          <Link to="/category/tools">Tools</Link>
          <Link to="/category/mom-baby">Mom & Baby</Link>
          <Link to="/category/wellness">Wellness</Link>
          <Link to="/category/minis">Minis</Link>
          <Link to="/category/gifts">Gifts</Link>
        </div>
      </div>
    </div>
  );
}
