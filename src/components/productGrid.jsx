import ProductCard from "./productCard";

function ProductGrid({
    products = [],
    onAddToCart,
    onViewDetails
}) {
    return (
        <div className="row g-4">

            {products.map((product) => (
                <div className="col-md-4 col-lg-3" key={product.id}>

                    <ProductCard
                        product={product}
                        onAddToCart={onAddToCart}
                        onViewDetails={onViewDetails}
                    />

                </div>
            ))}

        </div>
    );
}

export default ProductGrid;