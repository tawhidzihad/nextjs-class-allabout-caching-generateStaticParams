import ProductCard from "@/components/ProductCard";

const getProdutcs = async () => {
	const res = await fetch("http://localhost:4000/products", {
		next: { revalidate: 20 },
	});
	return res.json();
};

const ProductsPage = async () => {
	const products = await getProdutcs();

	return (
		<div className="px-5 py-3 space-y-4">
			<h2 className="text-center text-2xl">Products: {products.length}</h2>
			<div className="grid grid-cols-3 gap-5">
				{products.map((product, ind) => (
					<ProductCard key={ind} product={product}></ProductCard>
				))}
			</div>
		</div>
	);
};

export default ProductsPage;
