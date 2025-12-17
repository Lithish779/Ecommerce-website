export default function ProductArea() {
  return (
    <section className="px-12 mt-12 grid grid-cols-1 md:grid-cols-4 gap-10">

      {/* SIDEBAR */}
      <aside className="bg-white p-6 rounded-2xl shadow">
        <h3 className="font-semibold mb-4">Product</h3>
        <ul className="space-y-2 text-gray-700 text-sm">
          <li>Brown</li>
          <li>Black</li>
          <li>Green</li>
          <li>White</li>
        </ul>
      </aside>

      {/* PRODUCT GRID */}
      <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {[1,2,3,4,5,6].map((n) => (
          <div key={n} className="bg-white p-4 rounded-2xl shadow">
            <img
              className="rounded-xl"
              src="https://images.unsplash.com/photo-1606813907291-46d8b2c3f1b1"
            />
            <p className="mt-3 text-gray-700">Nike Zoom Overpower</p>
            <p className="font-semibold">$45.00</p>
          </div>
        ))}

      </div>

    </section>
  );
}
