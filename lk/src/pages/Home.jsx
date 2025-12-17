import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full">

      {/* ---------------- HERO BANNER ---------------- */}
      <div className="w-full py-12 bg-yellow-200">
        <div className="grid items-center grid-cols-1 gap-10 px-6 mx-auto max-w-7xl md:grid-cols-2">

          {/* Left Text Section */}
          <div>
            <h1 className="text-5xl font-bold leading-tight text-gray-900">
              Glazed skin goals
            </h1>

            <p className="max-w-md mt-4 text-lg text-gray-700">
              Up to 15% off on skin-protecting, dewy formulas from top brands.
            </p>

            <button className="px-8 py-3 mt-6 font-semibold text-white transition bg-black rounded-full hover:bg-gray-800">
              Shop Now
            </button>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <img
              className="rounded-xl w-[380px] h-[420px] object-cover shadow-lg"
              src="https://tira-cdn.s3.ap-south-1.amazonaws.com/media/ccms/campaign/origin/COSRX_Tira_March_02_copy_20240308124405.png"
              alt="hero-banner"
            />
          </div>
        </div>
      </div>

      {/* ---------------- BRANDS STRIP ---------------- */}
      <div className="px-6 py-10 mx-auto max-w-7xl">
        <h2 className="mb-6 text-3xl font-bold">Top Brands</h2>

        <div className="grid grid-cols-3 gap-6 sm:grid-cols-5 md:grid-cols-6">
          {[
            "https://1000logos.net/wp-content/uploads/2021/05/Nivea-logo.png",
            "https://1000logos.net/wp-content/uploads/2022/07/Lakme-Logo.png",
            "https://1000logos.net/wp-content/uploads/2020/09/Maybelline-Logo.png",
            "https://1000logos.net/wp-content/uploads/2022/07/Loreal-Logo.png",
            "https://1000logos.net/wp-content/uploads/2021/08/Cerave-Logo.png",
            "https://1000logos.net/wp-content/uploads/2021/05/Clinique-logo.png"
          ].map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-4 transition bg-white border cursor-pointer rounded-xl hover:shadow-md"
            >
              <img src={logo} className="object-contain h-12" />
            </div>
          ))}
        </div>
      </div>

      {/* ---------------- DEALS SECTION ---------------- */}
      <div className="px-6 py-10 mx-auto max-w-7xl">
        <h2 className="mb-6 text-3xl font-bold">Deals of the Day</h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="p-4 transition bg-white border shadow cursor-pointer rounded-xl hover:shadow-lg"
            >
              <img
                src="https://m.media-amazon.com/images/I/61ZRU9gnbxL._SL1500_.jpg"
                className="object-cover w-full h-48 rounded-lg"
              />
              <h3 className="mt-3 text-lg font-semibold">Special Product</h3>
              <p className="mt-1 text-xl font-bold text-purple-600">₹29999</p>
            </div>
          ))}
        </div>
      </div>

      {/* ---------------- FOOTER ---------------- */}
      <div className="py-10 mt-16 text-gray-300 bg-gray-900">
        <div className="grid gap-8 px-6 mx-auto max-w-7xl sm:grid-cols-3">
          <div>
            <h3 className="mb-3 text-xl font-semibold">E-Shop</h3>
            <p className="text-sm text-gray-400">
              Your one-stop destination for premium beauty & lifestyle products.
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
      </div>

    </div>
  );
}
