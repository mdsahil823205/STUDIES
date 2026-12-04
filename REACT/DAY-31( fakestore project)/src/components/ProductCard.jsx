import React from "react";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ item }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/product/${item.id}`)}
      className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between cursor-pointer hover:border-amber-500 transition"
    >
      {/* Product Image */}
      <div className="bg-white rounded-lg p-4 flex justify-center items-center h-52">
        <img
          src={item.image}
          alt={item.title}
          className="h-full object-contain"
        />
      </div>

      {/* Product Info */}
      <div className="mt-4 flex flex-col gap-2">
        <span className="text-xs uppercase tracking-wider text-amber-500 font-semibold">
          {item.category}
        </span>

        <h2 className="text-base font-semibold text-white line-clamp-2">
          {item.title}
        </h2>

        <div className="flex justify-between items-center mt-2 pt-2 border-t border-zinc-800">
          <span className="text-lg font-bold text-amber-400">
            ${item.price}
          </span>
          <span className="text-sm text-zinc-400">
            ⭐ {item.rating?.rate} ({item.rating?.count})
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;