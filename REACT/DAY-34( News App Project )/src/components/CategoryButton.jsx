import React, { useState } from "react";
import { useNewsContext } from "../context/NewsContext";

const categories = [
  "business",
  "entertainment",
  "general",
  "health",
  "science",
  "sports",
  "technology",
];

const CategoryButton = () => {
  const { fetchNews } = useNewsContext();
  const [activeCategory, setActiveCategory] = useState("");

  const handleCategoryClick = (item) => {
    setActiveCategory(item);
    fetchNews(item);
  };

  return (
    <div className="flex items-center justify-start lg:justify-center gap-2 sm:gap-3 md:gap-4 px-3 sm:px-6 py-2.5 sm:py-3 overflow-x-auto no-scrollbar sticky top-16 z-40 bg-black shadow-sm">
      {categories.map((item, index) => (
        <button
          key={index}
          onClick={() => handleCategoryClick(item)}
          className={`btn btn-xs sm:btn-sm md:btn-md capitalize shrink-0 ${
            activeCategory === item ? "btn-warning" : "btn-primary"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default CategoryButton;