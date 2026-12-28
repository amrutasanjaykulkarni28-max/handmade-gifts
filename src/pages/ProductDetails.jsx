import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import products from "../data/Products.js";
import CustomizationForm from "../components/CustomizationForm";

function ProductDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const product = products.find(
        (item) => item.id === Number(id)
    );

    const [quantity, setQuantity] = useState(1);

    const [customization, setCustomization] = useState({
        customName: "",
        color: "",
        size: "",
        message: ""
    });

    if (!product) {
        return (
            <div className="container text-center py-5">
                <h2>Product Not Found</h2>

                <button
                    className="btn btn-brand mt-3"
                    onClick={() => navigate("/shop")}
                >
                    Back To Shop
                </button>
            </div>
        );
    }

    const handleAddToCart = () => {

        let cart = JSON.parse(
            localStorage.getItem("handmadeCart")
        ) || [];

        const hasCustomization = Object.values(customization).some(
            (value) => value.trim() !== ""
        );

        const customizationData = hasCustomization
            ? customization
            : null;

        const existingProduct = cart.find(
            (item) =>
                item.id === product.id &&
                JSON.stringify(item.customization || null) ===
                JSON.stringify(customizationData)
        );

        if (existingProduct) {

            cart = cart.map((item) =>
                item.id === product.id &&
                JSON.stringify(item.customization || null) ===
                JSON.stringify(customizationData)
                    ? {
                        ...item,
                        quantity: item.quantity + quantity
                    }
                    : item
            );

        } else {

            cart.push({
                ...product,
                quantity: quantity,
                customization: customizationData
            });

        }

        localStorage.setItem(
            "handmadeCart",
            JSON.stringify(cart)
        );

        navigate("/cart");
    };

    return (
        <section className="product-details-page py-5">

            <div className="container">

                <div className="row g-5 align-items-center">

                    {/* Product Image */}

                    <div className="col-md-6">

                        <div className="product-details-image">

                            <img
                                src={product.image}
                                alt={product.name}
                                className="img-fluid"
                            />

                        </div>

                    </div>

                    {/* Product Information */}

                    <div className="col-md-6">

                        <p className="product-category">
                            {product.category}
                        </p>

                        <h2>{product.name}</h2>

                        <h3 className="product-price">
                            ₹{product.price}
                        </h3>

                        <p className="product-description">
                            {product.description}
                        </p>

                        <hr />

                        {/* Customization */}

                        <CustomizationForm
                            onCustomizationChange={setCustomization}
                        />

                        <hr />

                        {/* Quantity */}

                        <h5>Quantity</h5>

                        <div className="quantity-control">

                            <button
                                type="button"
                                onClick={() =>
                                    setQuantity(Math.max(1, quantity - 1))
                                }
                            >
                                -
                            </button>

                            <span>{quantity}</span>

                            <button
                                type="button"
                                onClick={() =>
                                    setQuantity(quantity + 1)
                                }
                            >
                                +
                            </button>

                        </div>

                        {/* Total Price */}

                        <h5 className="mt-4">
                            Total: ₹{product.price * quantity}
                        </h5>

                        {/* Buttons */}

                        <div className="product-details-buttons mt-4">

                            <button
                                className="btn btn-brand"
                                onClick={handleAddToCart}
                            >
                                Add To Cart
                            </button>

                            <button
                                className="btn btn-outline-dark"
                                onClick={() => navigate("/shop")}
                            >
                                Continue Shopping
                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default ProductDetails;