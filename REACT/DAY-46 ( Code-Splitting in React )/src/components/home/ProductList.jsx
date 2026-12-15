import React, { memo } from "react";

// Heavy dataset taaki is component ka JS chunk bada bane
const heavyProducts = Array.from({ length: 1000 }, (_, i) => ({
  id: i + 1,
  name: `Pro Gadget Model-${i + 1}`,
  price: 999 + (i % 5000),
  description: `High-performance industrial specification unit number ${i + 1} with extended warranty.`,
}));

const ProductList = () => {
  return (
    <section className="my-6">
      <h2 className="text-xl font-semibold mb-4">
        All Products ({heavyProducts.length} items loaded in separate chunk)
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-h-96 overflow-y-auto p-2 border rounded-lg">
        {heavyProducts.slice(0, 1000).map((item) => (
          <div key={item.id} className="p-4 border rounded shadow-xs">
            <h3 className="font-bold">{item.name}</h3>
            <p className="text-sm text-green-500">₹{item.price}</p>
            <p className="text-xs opacity-70 mt-1">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default memo(ProductList);
