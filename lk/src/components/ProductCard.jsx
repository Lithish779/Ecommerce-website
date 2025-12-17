import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product._id}`}
      className="p-4 transition bg-white border shadow cursor-pointer rounded-xl hover:shadow-lg"
    >
      <img
        src={product.image}
        alt={product.name}
        className="object-cover w-full rounded-lg h-60"
      />

      <h3 className="mt-3 text-lg font-semibold text-gray-800">
        {product.name}
      </h3>

      <p className="mt-1 text-xl font-bold text-purple-600">
        ₹{product.price}
      </p>
    </Link>
  );
}
