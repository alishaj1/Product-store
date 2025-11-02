import React from 'react';
import { Star } from "lucide-react";

export default function ProductCard({ product }) {
	return (
		<div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col h-full border border-gray-200">
			{/* Product Image */}
			<div className="relative w-full h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
				<img src={product.image} alt={product.title} className="object-contain w-full h-full p-4" />
			</div>

			{/* Product Info */}
			<div className="flex flex-col flex-grow p-4">
				<h3 className="font-semibold text-sm line-clamp-2 mb-2 text-gray-900">{product.title}</h3>
				<p className="text-xs text-gray-600 mb-3 line-clamp-2">{product.description}</p>

				{/* Rating */}
				{product.rating && (
					<div className="flex items-center gap-1 mb-3">
						<div className="flex items-center gap-0.5">
							{Array.from({ length: 5 }).map((_, i) => (
								<Star key={i} size={14} className={i < Math.round(product.rating.rate) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
								/>
							))}
						</div>
						<span className="text-xs font-medium text-gray-900 ml-1">{product.rating.rate}</span>
						<span className="text-xs text-gray-600">({product.rating.count})</span>
					</div>
				)}

				{/* Category Badge */}
				<div className="mb-3">
					<span className="inline-block px-2 py-1 bg-orange-100 text-orange-800 text-xs rounded-full capitalize font-medium">
						{product.category}
					</span>
				</div>

				{/* Price */}
				<div className="mt-auto pt-3 border-t border-gray-200">
					<p className="text-lg font-bold text-orange-600">${product.price.toFixed(2)}</p>
				</div>
			</div>
		</div>
	);
}