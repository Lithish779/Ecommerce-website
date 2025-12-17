import { Link } from "react-router-dom";
import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa";

export default function Navbar({ onSearch }) {
  return (
    <div className="shadow-md sticky top-0 bg-white z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-4">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-purple-600">
          E-Shop
        </Link>

        {/* Search Box */}
        <div className="flex items-center bg-gray-100 px-4 py-2 rounded-full w-1/2">
          <FaSearch className="text-gray-500" />
          <input
            onChange={(e) => onSearch(e.target.value)}
            type="text"
            placeholder="Search for products..."
            className="bg-transparent outline-none ml-2 w-full"
          />
        </div>

        {/* Menu */}
        <div className="flex items-center gap-6 text-lg">
          <Link to="/login" className="flex items-center gap-2">
            <FaUser /> Login
          </Link>

          <Link to="/cart" className="flex items-center gap-2">
            <FaShoppingCart /> Cart
          </Link>
        </div>
      </div>
    </div>
  );
}
