import React from 'react'
export default function ProductSkeleton() {
	return (
		<div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full border border-gray-200 mt-24">
			 {/* Image Skeleton  */}
			<div className="w-full h-48 bg-gray-200 animate-pulse" />
			{/* Content Skeleton */}
			<div className="flex flex-col flex-grow p-4 gap-3">
				{/* Title Skeleton */}
				<div className="h-4 bg-gray-200 rounded animate-pulse w-full" />
				{/* Description Skeleton */}
				<div className="h-3 bg-gray-200 rounded animate-pulse w-full" />
				{/* Rating Skeleton */}
				<div className="h-3 bg-gray-200 rounded animate-pulse w-1/3 mt-2" />
				{/* Badge Skeleton */}
				<div className="h-6 bg-gray-200 rounded-full animate-pulse w-20 mt-2" />
				{/* Price Skeleton */}
				<div className="mt-auto pt-3 border-t border-gray-200">
					<div className="h-6 bg-gray-200 rounded animate-pulse w-1/3" />
				</div>
			</div>
		</div>
	)
}
