export default function Stats() {
  return (
    <section className="px-12 grid grid-cols-1 md:grid-cols-3 gap-8">

      {/* SALES CARD */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <p className="text-gray-600 text-sm">Total Sales</p>
        <h2 className="text-4xl font-bold">$243.89</h2>
        <p className="text-xs text-gray-500 mt-2">View report</p>
      </div>

      {/* GREEN CENTER CARD */}
      <div className="bg-[#0D3B2E] text-white p-6 rounded-2xl shadow">
        <h2 className="text-6xl font-bold">50x</h2>
        <p className="text-lg mt-2">New customers every week</p>
      </div>

      {/* PARTNERSHIP CARD */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <p className="text-gray-600 text-sm mb-3">Partnering with ehjdnkjewncioewmany brands</p>
        <img
          src="https://dummyimage.com/500x250/ededed/000"
          className="rounded-xl"
        />
      </div>

    </section>
  );
}
