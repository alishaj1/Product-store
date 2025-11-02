import { useProducts } from "../context/ProductContext"
import { Search } from "lucide-react"

function SearchBar() {
  const { searchQuery, setSearchQuery } = useProducts()

  return (
    <div className="relative w-full">
       <h4 className='text-xl font-semibold mb-4'>Search</h4>
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 mt-5" />
      <input
        type="text" placeholder="Search products..." value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full pl-10 pr-4 py-2 h-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
      />
    </div>
  )
}

export default SearchBar