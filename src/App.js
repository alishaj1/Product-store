import './App.css';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import { CategoryFilter } from './components/CategoryFilter';
import ProductGrid from './components/ProductGrid';
import { ProductProvider } from "./context/ProductContext";
import { Pagination } from "./components/Pagination"


function App() {
	return (
		<div className="App">
			<div className='wrapper'>
				<Header></Header>
			</div>
			<div className='bg-gray-50 py-10 border-t-2'>
				<div className='wrapper text-left'>
					<ProductProvider>
						<SearchBar />
						<CategoryFilter />
						<ProductGrid />
						<Pagination />
					</ProductProvider>
				</div>
			</div>
		</div>
	);
}
export default App;