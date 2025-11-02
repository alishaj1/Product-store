import { useProducts } from "../context/ProductContext"

export function Pagination() {
  const { currentPage, totalPages, goToPage } = useProducts()

  if (totalPages <= 1) {
    return null
  }

  const pageNumbers = []
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i)
  }

  return (
    <div className="mt-12 flex justify-center gap-2">
      {/* Previous Button */}
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed" > Previous </button>

      {/* Page Numbers */}
      {pageNumbers.map((page) => (
        <button
          key={page} onClick={() => goToPage(page)} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${ currentPage === page ? "bg-gray-500 text-white" : "border border-gray-300 text-gray-700 hover:bg-gray-50"
          }`}  > {page}  </button>
      ))}

      {/* Next Button */}
      <button
        onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}
        className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed" >
        Next </button>
    </div>
  )
}
