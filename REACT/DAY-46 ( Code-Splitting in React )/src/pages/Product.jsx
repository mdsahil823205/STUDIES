import React, { useState } from "react";

const catalog = Array.from({ length: 14000 }, (_, i) => ({
  id: i + 1,
  title: `Ultra Pro Item #${i + 1}`,
  category: ["Laptops", "Mobiles", "Audio", "Wearables"][i % 4],
  price: 1200 + ((i * 193) % 90000),
  rating: (3.5 + ((i * 7) % 15) / 10).toFixed(1),
}));

const Product = () => {
  const [query, setQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  let result = catalog.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  if (sortOrder === "low") {
    result = [...result].sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high") {
    result = [...result].sort((a, b) => b.price - a.price);
  }

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        Product Catalog ({result.length} items)
      </h1>

      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className="input input-bordered w-full max-w-xs"
        />

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="select select-bordered"
        >
          <option value="default">Sort: Default</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-h-96 overflow-y-auto p-2 border rounded-lg">
        {result.slice(0, 60).map((item) => (
          <div key={item.id} className="p-4 border rounded-lg">
            <span className="badge badge-outline badge-sm">{item.category}</span>
            <h3 className="font-bold mt-2">{item.title}</h3>
            <p className="text-green-500 font-semibold">₹{item.price}</p>
            <p className="text-xs opacity-70">Rating: {item.rating} ★</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;