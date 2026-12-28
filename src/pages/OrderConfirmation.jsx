import { useState } from "react";
import { Link } from "react-router-dom";

function OrderConfirmation() {

    const [handmadeOrder] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("handmadeOrder")
            );
        } catch {
            return null;
        }
    });

    // Customer details
    const customerDetails =
        handmadeOrder?.customerDetails ||
        handmadeOrder?.customer ||
        handmadeOrder?.data ||
        handmadeOrder ||
        {};

    // Cart items
    const cartItems = Array.isArray(handmadeOrder?.cartItems)
        ? handmadeOrder.cartItems
        : Array.isArray(handmadeOrder?.items)
            ? handmadeOrder.items
            : [];

    // Customer name
    const customerName =
        customerDetails.CustomerName ||
        customerDetails.customerName ||
        customerDetails.name ||
        "";

    // Payment Method
    const paymentMethod =
        handmadeOrder?.paymentMethod ||
        customerDetails.PaymentMethod ||
        "Not available";

    const paymentMethodName = {
        cod: "Cash on Delivery",
        upi: "UPI",
        card: "Credit / Debit Card"
    };

    // Calculate subtotal
    const calculatedSubtotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.price || 0) * Number(item.quantity || 1),
        0
    );

    const subtotal = Number(
        handmadeOrder?.subtotal ?? calculatedSubtotal
    );

    const shippingCharges = Number(
        handmadeOrder?.shippingCharges ?? 0
    );

    const grandTotal = Number(
        handmadeOrder?.grandTotal ?? subtotal + shippingCharges
    );

    const hasOrder =
        handmadeOrder &&
        (cartItems.length > 0 || customerName);

    return (

        <section className="py-5 bg-light">

            <div className="container">

                <h1 className="text-center fw-bold mb-4">
                    Order Confirmation
                </h1>

                {hasOrder ? (

                    <div className="card shadow-sm border-0 p-4">

                        {/* Success Message */}

                        <div className="text-center bg-white p-4 rounded shadow-sm mb-4">

                            <h2 className="text-success fw-bold">
                                ✓ Order Placed Successfully!
                            </h2>

                            <p className="text-muted mb-0">
                                Thank you for shopping with Handmade Gifts.
                            </p>

                        </div>

                        <div className="row g-4">

                            {/* Customer Details */}

                            <div className="col-md-6">

                                <div className="bg-white p-4 rounded shadow-sm h-100">

                                    <h3 className="fw-bold mb-3">
                                        Customer Details
                                    </h3>

                                    <p className="text-secondary mb-2">
                                        <strong>Name:</strong>{" "}
                                        {customerName || "Not available"}
                                    </p>

                                    <p className="text-secondary mb-2">
                                        <strong>Email:</strong>{" "}
                                        {customerDetails.Email ||
                                            customerDetails.email ||
                                            "Not available"}
                                    </p>

                                    <p className="text-secondary mb-2">
                                        <strong>Phone:</strong>{" "}
                                        {customerDetails.Phone ||
                                            customerDetails.phone ||
                                            "Not available"}
                                    </p>

                                    <p className="text-secondary mb-2">
                                        <strong>Delivery Address:</strong>{" "}
                                        {customerDetails.DeliveryAddress ||
                                            customerDetails.address ||
                                            "Not available"}
                                    </p>

                                    <p className="text-secondary mb-2">
                                        <strong>City:</strong>{" "}
                                        {customerDetails.City ||
                                            customerDetails.city ||
                                            "Not available"}
                                    </p>

                                    <p className="text-secondary mb-2">
                                        <strong>State:</strong>{" "}
                                        {customerDetails.State ||
                                            customerDetails.state ||
                                            "Not available"}
                                    </p>

                                    <p className="text-secondary mb-2">
                                        <strong>Postal Code:</strong>{" "}
                                        {customerDetails.PostalCode ||
                                            customerDetails.postalCode ||
                                            "Not available"}
                                    </p>

                                    <p className="text-secondary mb-2">
                                        <strong>Payment Method:</strong>{" "}
                                        {paymentMethodName[paymentMethod] ||
                                            paymentMethod}
                                    </p>

                                </div>

                            </div>

                            {/* Order Summary */}

                            <div className="col-md-6">

                                <div className="bg-white p-4 rounded shadow-sm h-100">

                                    <h3 className="fw-bold mb-4">
                                        Order Summary
                                    </h3>

                                    {cartItems.length > 0 ? (

                                        cartItems.map((item, index) => (

                                            <div key={`${item.id}-${index}`}>

                                                <div className="d-flex gap-3 mb-3">

                                                    <img
                                                        src={item.image}
                                                        alt={item.name || "Product"}
                                                        width="85"
                                                        height="85"
                                                        className="rounded border"
                                                        style={{
                                                            objectFit: "cover"
                                                        }}
                                                    />

                                                    <div>

                                                        <h5 className="fw-bold">
                                                            {item.name || "Product"}
                                                        </h5>

                                                        <p className="text-secondary mb-1">
                                                            Quantity: {item.quantity || 1}
                                                        </p>

                                                        <p className="text-secondary mb-1">
                                                            Price: ₹{item.price}
                                                        </p>

                                                        {/* Customization Details */}

                                                        {item.customization && (
                                                            <div className="text-secondary mb-2">

                                                                <strong>Customization:</strong>

                                                                {item.customization.customName && (
                                                                    <p className="mb-0">
                                                                        Name: {item.customization.customName}
                                                                    </p>
                                                                )}

                                                                {item.customization.color && (
                                                                    <p className="mb-0">
                                                                        Color: {item.customization.color}
                                                                    </p>
                                                                )}

                                                                {item.customization.size && (
                                                                    <p className="mb-0">
                                                                        Size: {item.customization.size}
                                                                    </p>
                                                                )}

                                                                {item.customization.message && (
                                                                    <p className="mb-0">
                                                                        Message: {item.customization.message}
                                                                    </p>
                                                                )}

                                                            </div>
                                                        )}

                                                        <p className="fw-bold mb-0">
                                                            Subtotal: ₹
                                                            {Number(item.price || 0) *
                                                                Number(item.quantity || 1)}
                                                        </p>

                                                    </div>

                                                </div>

                                                <hr />

                                            </div>

                                        ))

                                    ) : (

                                        <p className="text-muted">
                                            Product details are not available.
                                        </p>

                                    )}

                                    <div className="d-flex justify-content-between mb-2">

                                        <span>Subtotal</span>

                                        <span>₹{subtotal}</span>

                                    </div>

                                    <div className="d-flex justify-content-between mb-2">

                                        <span>Shipping Charges</span>

                                        <span>₹{shippingCharges}</span>

                                    </div>

                                    <hr />

                                    <div className="d-flex justify-content-between">

                                        <h4 className="fw-bold">
                                            Grand Total
                                        </h4>

                                        <h4 className="fw-bold text-success">
                                            ₹{grandTotal}
                                        </h4>

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* Continue Shopping */}

                        <div className="text-center mt-4">

                            <Link
                                to="/shop"
                                className="btn btn-lg text-white"
                                style={{
                                    backgroundColor: "#7a1f3d"
                                }}
                            >
                                Continue Shopping
                            </Link>

                        </div>

                    </div>

                ) : (

                    <div className="text-center bg-white p-5 rounded shadow-sm">

                        <h3 className="fw-bold">
                            No Order Found!
                        </h3>

                        <p className="text-muted">
                            Please complete checkout first.
                        </p>

                        <Link
                            to="/shop"
                            className="btn text-white"
                            style={{
                                backgroundColor: "#7a1f3d"
                            }}
                        >
                            Go to Shop
                        </Link>

                    </div>

                )}

            </div>

        </section>

    );
}

export default OrderConfirmation;