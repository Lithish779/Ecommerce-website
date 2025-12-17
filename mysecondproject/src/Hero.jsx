export default function Hero() {
  return (
    <section className="px-12 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

      {/* LEFT BLOCK */}
      <div className="space-y-6">
        <p className="text-sm text-[#0D3B2E] font-semibold">
          #1 ECOMMERCE PLATFORM 2025
        </p>

        <h1 className="text-6xl font-bold text-[#0D3B2E] leading-tight">
          Explore, shop, <br /> repeat again.
        </h1>

        <p className="text-[#333] text-lg max-w-md">
          Commurz is a driving force behind the dreams of emerging
          entrepreneurs, a trusted partner for industry leaders.
        </p>

        <button className="px-6 py-3 bg-[#0D3B2E] text-white rounded-full font-medium hover:opacity-85 transition">
          Start free trial
        </button>
      </div>

      {/* RIGHT BLOCK: PRODUCT CARDS */}
      <div className="grid grid-cols-2 gap-6">

        {/* TOP RIGHT SHOE CARD */}
        <div className="bg-white rounded-2xl p-4 shadow">
          <img
            src="https://images.unsplash.com/photo-1606813907291-46d8b2c3f1b1"
            className="rounded-xl"
          />
          <p className="text-sm mt-2 text-gray-700">Nike Zoom Overpower</p>
          <p className="font-semibold">$45.00</p>
        </div>

        {/* BOTTOM RIGHT WOMAN WORKING */}
        <div className="bg-white rounded-2xl overflow-hidden shadow">
          <img
            src="https://images.unsplash.com/photo-1603415526960-f8f0a5f0f83b"
          />
        </div>
      </div>

    </section>
  );
}
