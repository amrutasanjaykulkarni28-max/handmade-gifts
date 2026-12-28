import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import FormInput from "../components/FormInput";

function Checkout() {

    const navigate = useNavigate();

    const {
        handleSubmit,
        register,
        watch,
        formState: { errors }
    } = useForm({
        defaultValues: {
            ShippingMethod: "standard",
            PaymentMethod: "cod"
        }
    });

    // Get Cart Items from LocalStorage
    const [cartItems] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("handmadeCart") || "[]"
            );
        } catch {
            return [];
        }
    });

    // Calculate Subtotal
    const subtotal = cartItems.reduce(
        (total, item) =>
            total + Number(item.price) * item.quantity,
        0
    );

    // Calculate Total Items
    const totalItems = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Shipping Method
    const shippingMethod = watch("ShippingMethod");

    const shippingCharges =
        shippingMethod === "express" ? 100 : 50;

    // Payment Method
    const paymentMethod = watch("PaymentMethod");

    // Calculate Grand Total
    const grandTotal = subtotal + shippingCharges;

    // Form Submit
    const onSubmit = (data) => {

        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        localStorage.setItem(
            "handmadeOrder",
            JSON.stringify({
                customerDetails: data,
                cartItems: cartItems,
                subtotal: subtotal,
                shippingCharges: shippingCharges,
                grandTotal: grandTotal,
                paymentMethod: data.PaymentMethod
            })
        );

        navigate("/OrderConfirmation");
    };

    return (
        <section className="checkout-section py-5">

            <div className="container">

                <h1 className="text-center mb-4">
                    Checkout
                </h1>

                <div className="row g-4">

                    {/* Customer Details */}
                    <div className="col-md-7">

                        <div className="card p-4">

                            <h3 className="mb-4">
                                Customer Details
                            </h3>

                            <form onSubmit={handleSubmit(onSubmit)}>

                                <FormInput
                                    label="Customer Name"
                                    type="text"
                                    name="CustomerName"
                                    placeholder="Enter Your Name"
                                    register={register}
                                    error={errors.CustomerName}
                                    rules={{
                                        required: "Enter Customer Name"
                                    }}
                                />

                                <FormInput
                                    label="Email"
                                    type="email"
                                    name="Email"
                                    placeholder="Enter Your Email"
                                    register={register}
                                    error={errors.Email}
                                    rules={{
                                        required: "Email is required",
                                        pattern: {
                                            value: /^\S+@\S+\.\S+$/,
                                            message: "Enter a valid Email Address"
                                        }
                                    }}
                                />

                                <FormInput
                                    label="Phone Number"
                                    type="tel"
                                    name="Phone"
                                    placeholder="Enter Your Phone Number"
                                    register={register}
                                    error={errors.Phone}
                                    rules={{
                                        required: "Phone Number is Required",
                                        pattern: {
                                            value: /^[6-9]\d{9}$/,
                                            message: "Enter a valid 10-digit mobile number"
                                        }
                                    }}
                                />

                                {/* Delivery Address */}
                                <div className="mb-3">

                                    <label className="form-label">
                                        Delivery Address
                                    </label>

                                    <textarea
                                        className="form-control"
                                        placeholder="Enter Your Delivery Address"
                                        {...register("DeliveryAddress", {
                                            required: "Enter Your Address"
                                        })}
                                    ></textarea>

                                    {errors.DeliveryAddress && (
                                        <small className="text-danger">
                                            {errors.DeliveryAddress.message}
                                        </small>
                                    )}

                                </div>

                                <FormInput
                                    label="City"
                                    type="text"
                                    name="City"
                                    placeholder="Enter Your City"
                                    register={register}
                                    error={errors.City}
                                    rules={{
                                        required: "Enter Your City"
                                    }}
                                />

                                <FormInput
                                    label="State"
                                    type="text"
                                    name="State"
                                    placeholder="Enter Your State"
                                    register={register}
                                    error={errors.State}
                                    rules={{
                                        required: "Enter Your State"
                                    }}
                                />

                                <FormInput
                                    label="Postal Code"
                                    type="text"
                                    name="PostalCode"
                                    placeholder="Enter Your Postal Code"
                                    register={register}
                                    error={errors.PostalCode}
                                    rules={{
                                        required: "Pincode is required",
                                        pattern: {
                                            value: /^[1-9]\d{5}$/,
                                            message: "Enter a valid 6-digit pincode"
                                        }
                                    }}
                                />

                                {/* Shipping Method */}
                                <div className="mb-4">

                                    <label className="form-label">
                                        Shipping Method
                                    </label>

                                    <div className="form-check">

                                        <input
                                            type="radio"
                                            className="form-check-input"
                                            value="standard"
                                            {...register("ShippingMethod", {
                                                required: "Please select a shipping method"
                                            })}
                                        />

                                        <label className="form-check-label">
                                            Standard Delivery (₹50)
                                        </label>

                                    </div>

                                    <div className="form-check">

                                        <input
                                            type="radio"
                                            className="form-check-input"
                                            value="express"
                                            {...register("ShippingMethod", {
                                                required: "Please select a shipping method"
                                            })}
                                        />

                                        <label className="form-check-label">
                                            Express Delivery (₹100)
                                        </label>

                                    </div>

                                    {errors.ShippingMethod && (
                                        <small className="text-danger">
                                            {errors.ShippingMethod.message}
                                        </small>
                                    )}

                                </div>

                                {/* Payment Method */}
                                <div className="mb-4">

                                    <label className="form-label">
                                        Payment Method
                                    </label>

                                    <div className="form-check">

                                        <input
                                            type="radio"
                                            className="form-check-input"
                                            value="cod"
                                            {...register("PaymentMethod", {
                                                required: "Please select a payment method"
                                            })}
                                        />

                                        <label className="form-check-label">
                                            <i className="bi bi-cash-stack me-2"></i>
                                            Cash on Delivery
                                        </label>

                                    </div>

                                    <div className="form-check">

                                        <input
                                            type="radio"
                                            className="form-check-input"
                                            value="upi"
                                            {...register("PaymentMethod", {
                                                required: "Please select a payment method"
                                            })}
                                        />

                                        <label className="form-check-label">
                                            <i className="bi bi-phone me-2"></i>
                                            UPI
                                        </label>

                                    </div>

                                    <div className="form-check">

                                        <input
                                            type="radio"
                                            className="form-check-input"
                                            value="card"
                                            {...register("PaymentMethod", {
                                                required: "Please select a payment method"
                                            })}
                                        />

                                        <label className="form-check-label">
                                            <i className="bi bi-credit-card me-2"></i>
                                            Credit / Debit Card
                                        </label>

                                    </div>

                                    {errors.PaymentMethod && (
                                        <small className="text-danger">
                                            {errors.PaymentMethod.message}
                                        </small>
                                    )}

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-brand w-100"
                                    disabled={cartItems.length === 0}
                                >
                                    Place Order
                                </button>

                            </form>

                        </div>

                    </div>

                    {/* Order Summary */}
                    <div className="col-md-5">

                        <div className="card p-4">

                            <h3 className="mb-4">
                                Order Summary
                            </h3>

                            {cartItems.length === 0 ? (

                                <p className="text-danger">
                                    Your Cart is Empty!
                                </p>

                            ) : (

                                cartItems.map((item, index) => (

                                    <div
                                        className="d-flex align-items-center gap-3 mb-3"
                                        key={`${item.id}-${index}`}
                                    >

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            width="80"
                                            height="80"
                                            style={{
                                                objectFit: "cover",
                                                borderRadius: "8px"
                                            }}
                                        />

                                        <div>

                                            <h6>{item.name}</h6>

                                            <p className="mb-1">
                                                Quantity: {item.quantity}
                                            </p>

                                            <p className="mb-1">
                                                Price: ₹{item.price}
                                            </p>

                                            <p className="fw-bold mb-0">
                                                Subtotal: ₹
                                                {Number(item.price) * item.quantity}
                                            </p>

                                        </div>

                                    </div>

                                ))

                            )}

                            <hr />

                            <div className="d-flex justify-content-between mb-2">
                                <span>Total Items</span>
                                <span>{totalItems}</span>
                            </div>

                            <div className="d-flex justify-content-between mb-2">
                                <span>Subtotal</span>
                                <span>₹{subtotal}</span>
                            </div>

                            <div className="d-flex justify-content-between mb-2">
                                <span>Shipping Charges</span>
                                <span>₹{shippingCharges}</span>
                            </div>

                            <div className="d-flex justify-content-between mb-2">
                                <span>Payment Method</span>
                                <span>
                                    {paymentMethod === "cod"
                                        ? "Cash on Delivery"
                                        : paymentMethod === "upi"
                                            ? "UPI"
                                            : "Credit / Debit Card"}
                                </span>
                            </div>

                            <hr />

                            <div className="d-flex justify-content-between">
                                <h5 className="fw-bold">
                                    Grand Total
                                </h5>

                                <h5 className="fw-bold">
                                    ₹{grandTotal}
                                </h5>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Checkout;