
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CartContent from "../context/CartContext";

function Cart() {

    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState(
        JSON.parse(localStorage.getItem("handmadeCart")) || []
    );

    // Update LocalStorage
    const updateCart = (updatedCart) => {
        setCartItems(updatedCart);
        localStorage.setItem("handmadeCart", JSON.stringify(updatedCart));
    };

    // Remove Product
    const handleRemove = (id) => {
        const updatedCart = cartItems.filter(
            (item) => item.id !== id
        );

        updateCart(updatedCart);
    };

    // Change Quantity
    const handleQuantityChange = (id, newQuantity) => {

        if (newQuantity < 1) return;

        const updatedCart = cartItems.map((item) =>
            item.id === id
                ? { ...item, quantity: newQuantity  }
                : item
        );

        updateCart(updatedCart);
    };

    // Total Items
    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Total Price
    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (

        <div className="container py-5">

            <h2 className="text-center mb-5">
                Shopping Cart
            </h2>

            {cartItems.length === 0 ? (

                <div className="text-center py-5">

                    <i className="bi bi-cart-x display-1 text-muted"></i>

                    <h4 className="mt-3">
                        Your Cart is Empty
                    </h4>

                    <p className="text-muted">
                        Add some handmade products to your cart.
                    </p>

                    <button
                        className="btn btn-brand"
                        onClick={() => navigate("/shop")}
                    >
                        Continue Shopping
                    </button>

                </div>

            ) : (

                <div className="row g-4">

                    {/* Cart Products */}
                    <div className="col-lg-8">

                       <CartContent
    cartItems={cartItems}
    onRemove={handleRemove}
    onQuantityChange={handleQuantityChange}
/>

                        <button
                            className="btn btn-outline-dark mt-3"
                            onClick={() => navigate("/shop")}
                        >
                            <i className="bi bi-arrow-left"></i>
                            Continue Shopping
                        </button>

                    </div>

                    {/* Order Summary */}
                    <div className="col-lg-4">

                        <div className="cart-summary p-4 rounded-3 shadow-sm">

                            <h4 className="mb-4">
                                Order Summary
                            </h4>

                            <div className="d-flex justify-content-between mb-3">

                                <span>Total Items</span>

                                <span>{totalItems}</span>

                            </div>

                            <div className="d-flex justify-content-between mb-3">

                                <span>Subtotal</span>

                                <span>₹{totalPrice}</span>

                            </div>

                            <div className="d-flex justify-content-between mb-3">

                                <span>Shipping</span>

                                <span className="text-success">Free</span>

                            </div>

                            <hr />

                            <div className="d-flex justify-content-between mb-4">

                                <h5>Total</h5>

                                <h5 className="text-danger">
                                    ₹{totalPrice}
                                </h5>

                            </div>

                            <button
                                className="btn btn-brand w-100"
                                onClick={() => navigate("/checkout")}
                            >
                                Proceed to Checkout
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Cart;
