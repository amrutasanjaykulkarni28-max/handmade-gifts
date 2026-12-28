import CartItem from "../components/CartItem";

function CartContent({ cartItems, onRemove, onQuantityChange }) {

    if (!cartItems || cartItems.length === 0) {
        return (
            <div className="cart-empty text-center p-5">
                <i className="bi bi-cart-x fs-1"></i>
                <h4>Your Cart is Empty</h4>
                <p>Looks like you haven't added anything yet.</p>
            </div>
        );
    }

    return (
        <div className="cart-content">
            {cartItems.map((item, index) => (
                <CartItem
                    key={`${item.id}-${index}`}
                    cartItem={item}
                    onRemove={onRemove}
                    onQuantityChange={onQuantityChange}
                />
            ))}
        </div>
    );
}

export default CartContent;