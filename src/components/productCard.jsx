function ProductCard({ product, onAddToCart, onViewDetails }) {

    return (
        <div className="card h-100 shadow-sm product-card">

            {/* Product Image */}
            <img
                src={product.image}
                alt={product.name}
                className="card-img-top product-image"
            />

            <div className="card-body d-flex flex-column">

                {/* Product Details */}
                <h5 className="card-title">
                    {product.name}
                </h5>

                <p className="card-text">
                    ₹{product.price}
                </p>

                <p className="card-text">
                    {product.category}
                </p>

                <p className="card-text">
                    <i className="bi bi-star-fill"></i> {product.rating}
                </p>

                {/* Product Buttons */}
                <div className="shop-card-buttons mt-auto">

                    <button
                        className="shop-cart-btn"
                        onClick={() => onAddToCart(product)}
                    >
                        <i className="bi bi-bag-plus"></i>
                        Add To Cart
                    </button>

                    <button
                        className="shop-view-btn"
                        onClick={() => onViewDetails(product.id)}
                    >
                        <i className="bi bi-eye"></i>
                        View Details
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductCard;