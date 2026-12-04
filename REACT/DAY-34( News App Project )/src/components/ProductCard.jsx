import React from "react";

const ProductCard = ({ item }) => {
  return (
    <div className="card bg-base-100 w-full min-w-0 shadow-sm border border-base-300 flex flex-col justify-between rounded-xl sm:rounded-2xl">
      {/* News Image */}
      <figure className="p-1.5 sm:p-3 overflow-hidden h-28 sm:h-44 lg:h-52">
        <img
          className="rounded-lg sm:rounded-xl w-full h-full object-cover"
          src={
            item?.urlToImage ||
            "https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          }
          alt={item?.title || "News Image"}
        />
      </figure>

      {/* News Body */}
      <div className="card-body p-2 sm:p-4 lg:p-5 pt-1 sm:pt-2 flex flex-col justify-between gap-1">
        <div>
          <span className="badge badge-outline badge-warning badge-xs sm:badge-sm mb-1 sm:mb-2 max-w-full truncate">
            {item?.source?.name || "News"}
          </span>

          <h2 className="card-title text-xs sm:text-sm lg:text-base line-clamp-2 leading-tight sm:leading-snug">
            {item?.title}
          </h2>

          <p className="text-[11px] sm:text-xs lg:text-sm text-gray-400 mt-1 sm:mt-2 line-clamp-2 sm:line-clamp-3">
            {item?.description || "No description available."}
          </p>
        </div>

        {/* Read More Action */}
        <div className="card-actions justify-between items-center mt-2 sm:mt-4 pt-1.5 sm:pt-2 border-t border-base-300 gap-1">
          <span className="text-[10px] sm:text-xs text-gray-500">
            {item?.publishedAt
              ? new Date(item.publishedAt).toLocaleDateString()
              : ""}
          </span>

          <a
            href={item?.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-xs sm:btn-sm px-2 sm:px-3 text-[10px] sm:text-xs"
          >
            Read More
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;