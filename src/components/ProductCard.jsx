import React from "react";

const ProductCard = ({ product }) => {
	const { id, name, price, category, brand } = product;

	return (
		<div className="card bg-base-100 card-md shadow-sm">
			<div className="card-body">
				<h2 className="card-title">{name}</h2>
				<p>Price: {price}</p>
				<p>Category: {category}</p>
				<p>Brand: {brand}</p>
				<div className="justify-end card-actions">
					<button className="btn btn-primary">Buy Now</button>
				</div>
			</div>
		</div>
	);
};

export default ProductCard;
