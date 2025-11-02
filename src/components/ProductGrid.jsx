import React from 'react';
import ProductCard from './ProductCard';
import { useProducts } from '../context/ProductContext';
import  ProductSkeleton  from "./ProductSkeleton"

export default function ProductGrid() {
  const { visibleProducts, loading, selectedCategory } = useProducts()

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    )
  }

if (visibleProducts.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-500 text-lg">No products found.</p>
      </div>
    )
  }
  return (
    <div className="pt-10">
      <h4 className="text-xl font-semibold mb-6 capitalize">{selectedCategory} Products</h4>
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {visibleProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
