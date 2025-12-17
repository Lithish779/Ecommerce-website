import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      padding: "10px 20px",
      backgroundColor: "white",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      position: "sticky",
      top: 0,
      zIndex: 10
    }}>
      
      {/* LOGO */}
      <Link to="/" style={{ fontSize: "24px", fontWeight: "bold", color: "#2874F0", marginRight: "20px", textDecoration: "none" }}>
        Flipkart
      </Link>

      {/* SEARCH BAR */}
      <div style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        background: "#f1f5ff",
        padding: "8px 12px",
        borderRadius: "6px",
        marginRight: "20px"
      }}>
        <span style={{ marginRight: "8px", opacity: 0.6 }}>🔍</span>
        <input
          placeholder="Search for Products, Brands and More"
          style={{
            border: "none",
            outline: "none",
            width: "100%",
            background: "transparent"
          }}
        />
      </div>

      {/* LOGIN / PROFILE */}
      <Link
        to="/login"
        style={{
          marginRight: "20px",
          textDecoration: "none",
          color: "black",
          fontSize: "16px",
          display: "flex",
          alignItems: "center",
          gap: "6px"
        }}
      >
        👤 Login
      </Link>

      {/* CART */}
      <Link
        to="/cart"
        style={{
          marginRight: "20px",
          textDecoration: "none",
          color: "black",
          fontSize: "16px",
          display: "flex",
          alignItems: "center",
          gap: "6px"
        }}
      >
        🛒 Cart
      </Link>

      {/* SELLER */}
      <Link
        to="/seller"
        style={{
          marginRight: "20px",
          textDecoration: "none",
          color: "black",
          fontSize: "16px",
          display: "flex",
          alignItems: "center",
          gap: "6px"
        }}
      >
        🏬 Become a Seller
      </Link>

      {/* OPTIONS MENU */}
      <div style={{ fontSize: "24px", cursor: "pointer" }}>⋮</div>
    </div>
  );
}
