import QuantitySelector from "./QuantitySelector";

function CartItem({ cartItem, onRemove, onQuantityChange }) {

    return (
        <div className="cart-item d-flex align-items-center gap-3 p-3 mb-3">

            {/* Product Image */}
            <img
                src={cartItem.image}
                alt={cartItem.name}
                className="cart-item-image"
            />

            {/* Product Details */}
            <div className="flex-grow-1">

                <h5 className="mb-1">
                    {cartItem.name}
                </h5>

                <p className="mb-1 text-muted">
                    {cartItem.category}
                </p>

                <p className="cart-item-price mb-2">
                    ₹{cartItem.price}
                </p>

                {/* Customization Details */}
                {cartItem.customization && (
                    <div className="cart-customization mb-3">

                        <h6>Customization:</h6>

                        {cartItem.customization.customName && (
                            <p className="mb-1">
                                Name: {cartItem.customization.customName}
                            </p>
                        )}

                        {cartItem.customization.color && (
                            <p className="mb-1">
                                Color: {cartItem.customization.color}
                            </p>
                        )}

                        {cartItem.customization.size && (
                            <p className="mb-1">
                                Size: {cartItem.customization.size}
                            </p>
                        )}

                        {cartItem.customization.message && (
                            <p className="mb-1">
                                Message: {cartItem.customization.message}
                            </p>
                        )}

                    </div>
                )}

                {/* Quantity Selector */}
                <QuantitySelector
                    quantity={cartItem.quantity}
                    onDecrease={() =>
                        onQuantityChange(
                            cartItem.id,
                            cartItem.quantity - 1
                        )
                    }
                    onIncrease={() =>
                        onQuantityChange(
                            cartItem.id,
                            cartItem.quantity + 1
                        )
                    }
                />

            </div>

            {/* Subtotal and Remove */}
            <div className="text-end">

                <h6>
                    ₹{cartItem.price * cartItem.quantity}
                </h6>

                <button
                    className="btn btn-sm btn-outline-danger mt-2"
                    onClick={() => onRemove(cartItem.id)}
                >
                    <i className="bi bi-trash"></i> Remove
                </button>

            </div>

        </div>
    );
}

export default CartItem;