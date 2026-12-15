import React, { memo } from "react";

const Products = ({ filterProduct, handleSelect }) => {
  console.log("children re-render hua");
  return (
    <div className="px-6 border-2 w-300 overflow-x-hidden">
      <h1 className="sticky top-1 text-center capitalize text-2xl underline underline-offset-6">
        All Products
      </h1>
      <div className="h-full">
        {filterProduct.map((item, index) => (
          <p key={index} className="my-1 text-lg">
            <span key={index}> {index + 1} ---- </span> {item}{" "}
            <button
              onClick={() => {
                handleSelect(item);
              }}
              className=" active:scale-98 cursor-pointer"
            >
              select
            </button>
          </p>
        ))}
      </div>
    </div>
  );
};

export default memo(Products);
