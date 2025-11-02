import React from "react";
import { useProducts } from "../context/ProductContext";
import CategoryFilterSkeleton from "./CategoryFilterSkeleton";

export function CategoryFilter() {
  const { categories, selectedCategory, setSelectedCategory, loading } = useProducts();

  if (loading) return <CategoryFilterSkeleton />;

  return (
    <>
      <h4 className="text-xl font-semibold mt-8">Categories</h4>
      <div className="flex flex-wrap gap-2 mt-4">
        <button
          onClick={() => setSelectedCategory("all")}
          className={`px-4 py-2 text-base flex-shrink-0 rounded-lg font-medium transition-colors snap-start ${selectedCategory === "all"
              ? "bg-red-600 text-white"
              : "text-gray-800 border"
            }`}
        > All Products </button>

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 text-base flex-shrink-0 rounded-lg font-medium transition-colors capitalize snap-start ${selectedCategory === category
                ? "bg-red-600 text-white"
                : "text-gray-800 border"
              }`}
            style={{ marginRight: 0 }} // ensure no right margin on buttons
          >
            {category}
          </button>
        ))}

        {/* Invisible spacer to create a right-side peek */}
        <div className="flex-shrink-0" style={{ width: '20vw' }} aria-hidden="true"></div>
      </div>

    </>
  );
}
