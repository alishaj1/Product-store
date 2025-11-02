import React from "react";

export default function CategoryFilterSkeleton() {
  return (
    <div className="mt-8">
      <h4 className="text-xl font-semibold mb-4">Categories</h4>
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-10 w-28 bg-gray-200 rounded-lg animate-pulse"
          ></div>
        ))}
      </div>
    </div>
  );
}
