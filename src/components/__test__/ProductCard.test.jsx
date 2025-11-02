import React from 'react';
import { render, screen } from '@testing-library/react';
import ProductCard from '../ProductCard';

describe("ProductCard", () => {
	const mockProduct = {
		id: 1,
		title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
		price: 109.95,
		category: "men's clothing",
		description: "High quality backpack with multiple compartments",
		image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
		rating: {
			rate: 4.5,
			count: 234,
		},
	}

	test("renders product details correctly for backpack product", () => {
		render(<ProductCard product={mockProduct} />)
		expect(screen.getByText(/Fjallraven - Foldsack No. 1 Backpack/i)).toBeInTheDocument()
		expect(screen.getByText("$109.95")).toBeInTheDocument()
		expect(screen.getByText(/men's clothing/i)).toBeInTheDocument()
		expect(screen.getByText(/High quality backpack with multiple compartments/i)).toBeInTheDocument()
	})

	test("formats price correctly with two decimal places for whole numbers", () => {
		const productWithWholePrice = { ...mockProduct, price: 29 }
		render(<ProductCard product={productWithWholePrice} />)

		expect(screen.getByText("$29.00")).toBeInTheDocument()
	})

	test("formats price correctly with two decimal places for decimals", () => {
		const productWithDecimal = { ...mockProduct, price: 29.5 }
		render(<ProductCard product={productWithDecimal} />)

		expect(screen.getByText("$29.50")).toBeInTheDocument()
	})

	test("renders category badge with capitalize style for men's clothing", () => {
		render(<ProductCard product={mockProduct} />)

		const badge = screen.getByText(/men's clothing/i).closest("span")
		expect(badge).toHaveClass("bg-orange-100", "text-orange-800", "capitalize")
	})


});