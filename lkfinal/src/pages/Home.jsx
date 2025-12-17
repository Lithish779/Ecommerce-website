import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="w-full">

      {/* ---------------- HERO BANNER ---------------- */}
      <motion.div
        className="w-full py-12 bg-yellow-200"
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid items-center grid-cols-1 gap-10 px-6 mx-auto max-w-7xl md:grid-cols-2">

          {/* Left Text Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h1 className="text-5xl font-bold leading-tight text-gray-900">
              Glazed skin goals
            </h1>

            <p className="max-w-md mt-4 text-lg text-gray-700">
              Up to 15% off on skin-protecting, dewy formulas.
            </p>

            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 mt-6 font-semibold text-white bg-black rounded-full"
            >
              Shop Now
            </motion.button>
          </motion.div>

          {/* Right Image */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            whileHover={{ scale: 1.03 }}
          >
            <img
              className="rounded-xl w-[380px] h-[420px] object-cover shadow-lg"
              src="https://media6.ppl-media.com/mediafiles/blogs/skincare_routine_1024x684_b49ad26d9f.png"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* ---------------- BRANDS STRIP ---------------- */}
      <div className="px-6 py-10 mx-auto max-w-7xl">
        <motion.h2
          className="mb-6 text-3xl font-bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Top Brands
        </motion.h2>

        <div className="grid grid-cols-3 gap-6 sm:grid-cols-5 md:grid-cols-6">
          {[
            "https://www.pngplay.com/wp-content/uploads/9/Polo-Ralph-Lauren-Logo-Logo-Transparent-Images.png",
            "https://upload.wikimedia.org/wikipedia/commons/5/53/H%26M-Logo.svg",
            "https://logohistory.net/wp-content/uploads/2023/02/Nike-Logo.png",
            "https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/23dc772e-e7e1-4cfa-81df-125bd93b6744.jpg",
            "https://download.logo.wine/logo/Zara_(retailer)/Zara_(retailer)-Logo.wine.png",
            "https://logos-world.net/wp-content/uploads/2020/04/Puma-Logo.png"
          ].map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.12 }}
              className="flex items-center justify-center p-4 bg-white border shadow-sm cursor-pointer rounded-xl"
            >
              <img src={logo} className="object-contain h-12" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* ---------------- DEALS SECTION ---------------- */}
      <div className="px-6 py-10 mx-auto max-w-7xl">
        <h2 className="mb-6 text-3xl font-bold">Deals of the Day</h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {[1, 2,3,4].map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              whileHover={{ rotateX: 6, rotateY: -6, scale: 1.05 }}
              style={{ transformStyle: "preserve-3d" }}
              className="p-4 bg-white border shadow cursor-pointer rounded-xl"
            >
              <img
                src="https://img.freepik.com/premium-vector/cosmetics-skin-care-product-ads-with-bottle-banner-ad-beauty-products-with-paper-art-love_258787-2914.jpg"
                className="object-cover w-full h-48 rounded-lg"
              />
              <h3 className="mt-3 text-lg font-semibold">Special Product</h3>
              <p className="mt-1 text-xl font-bold text-blue-600">₹299</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ---------------- FOOTER ---------------- */}
      <motion.div
        className="py-10 mt-16 text-gray-300 bg-gray-900"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
      >
        <div className="grid gap-8 px-6 mx-auto max-w-7xl sm:grid-cols-3">
          <div>
            <h3 className="mb-3 text-xl font-semibold">E-Shop</h3>
            <p className="text-sm text-gray-400">
              Premium lifestyle & beauty products.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-xl font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>About Us</li>
              <li>Customer Service</li>
              <li>Return Policy</li>
              <li>Terms & Conditions</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xl font-semibold">Follow Us</h3>
            <p className="text-sm">Instagram | Facebook | Twitter</p>
          </div>
        </div>
      </motion.div>

    </div>
  );
}
