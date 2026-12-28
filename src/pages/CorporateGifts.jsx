
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import CorporateHeroBanner from '../assets/Images/corporate-hero-banner.webp';

import CorporateWelcomeKits from '../assets/Images/corporate-welcome-kit.jpg';
import EmployeeAppreciationGifts from '../assets/Images/employee-appreciation-gift.jpeg';
import CorporateClientGifts from '../assets/Images/corporate-client-gift.jpg';
import CorporateEventMerchandise from '../assets/Images/corporate-event-merchandise.webp';
import CorporateFestiveHampers from '../assets/Images/corporate-festive-hampers.webp';

import SignatureWelcomeKit from '../assets/Images/signature-welcome-kit.webp';
import SignatureEmployeeHamper from '../assets/Images/signature-employee-hamper.avif';
import SignatureClientGiftBox from '../assets/Images/signature-client-gift.jpg';
import SignatureFestiveHamper from '../assets/Images/signature-festive-hamper.avif';

function CorporateGifts() {

  const [submitted, setSubmitted] = useState(false);

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    console.log("Enquiry Submitted:", data);
    setSubmitted(true);
    reset();
  };

  return (
    <section>
      <div className="card top-card">

        {/* Hero Section */}
        <div className="container">
          <div className="row p-4 pt-lg-5 align-items-center rounded-3 border shadow-lg">

            <div className="col-md-6">
              <img
                src={CorporateHeroBanner}
                alt="Corporate Gift Kit"
                className="img-fluid rounded"
              />
            </div>

            <div className="col-md-6 p-3 p-lg-5">

              <h1 className="display-4 fw-bold text-body-emphasis">
                Gifts that Makes Strong
                <span> Impression</span>
              </h1>

              <p className="lead hero-description text-dark">
                Make every business relationship special with thoughtfully curated corporate gifts. From employee onboarding kits and team appreciation gifts to client hampers, event merchandise, and festive collections, we create personalized gifting experiences that leave a lasting impression.
              </p>

              <div className="hero-buttons d-grid gap-2 d-md-flex">
                <Link to="/shop" className="btn btn-brand btn-lg me-3">
                  Explore Collections
                </Link>
              </div>

            </div>
          </div>
        </div>

        {/* Shop By Category */}
        <div className="container py-5">
          <div className="row category-card align-items-center rounded-3 border shadow-lg">

            <div className="text-center">
              <h3 className="text-dark fw-bold py-5">
                Shop By Category
              </h3>
            </div>

            <div className="col-md-3 text-center">
              <img
                src={CorporateWelcomeKits}
                alt="Welcome kits image"
                className="img-fluid"
              />
              <h5>Welcome kits</h5>
              <p className="text-dark">
                Thoughtfully created welcome kits to make every new employee feel special
              </p>
            </div>

            <div className="col-md-3 text-center">
              <img
                src={EmployeeAppreciationGifts}
                alt="Employee gifts image"
                className="img-fluid"
              />
              <h5>Employee Gifts</h5>
              <p className="text-dark">
                Celebrate and appreciate your teams hard work with Personalized gifts
              </p>
            </div>

            <div className="col-md-3 text-center">
              <img
                src={CorporateClientGifts}
                alt="Client gifts image"
                className="img-fluid"
              />
              <h5>Client Gifts</h5>
              <p className="text-dark">
                Build lasting business relationships with elegant and customized gifts.
              </p>
            </div>

            <div className="col-md-3 text-center">
              <img
                src={CorporateEventMerchandise}
                alt="Event merchandise image"
                className="img-fluid"
              />
              <h5>Event Merchandise</h5>
              <p className="text-dark">
                Make corporate events memorable with customized merchandise and branded products.
              </p>
            </div>

            <div className="col-md-3 text-center">
              <img
                src={CorporateFestiveHampers}
                alt="Festive hampers image"
                className="img-fluid"
              />
              <h5>Festive Hampers</h5>
              <p className="text-dark">
                Spread festive joy with beautifully packed corporate gift hampers.
              </p>
            </div>

          </div>
        </div>

        {/* Our Signature Picks */}
        <div className="container py-5">
          <div className="row signature-card align-items-center rounded-3 border shadow-lg">

            <div className="text-center">
              <h3>Our Signature Picks</h3>
            </div>

            <div className="col-md-3">
              <img
                src={SignatureWelcomeKit}
                alt="Welcome Kit"
                className="img-fluid"
              />
              <h5>Welcome Kit</h5>
              <button
                type="button"
                className="btn btn-primary mt-3 corporate-quote"
                onClick={() => {
                  document.getElementById('corporate-enquiry')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Request a Quote
              </button>
            </div>

            <div className="col-md-3">
              <img
                src={SignatureEmployeeHamper}
                alt="Employee Appreciation Hamper"
                className="img-fluid"
              />
              <h5>Employee Appreciation Hamper</h5>
              <button
                type="button"
                className="btn btn-primary mt-3 corporate-quote"
                onClick={() => {
                  document.getElementById('corporate-enquiry')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Request a Quote
              </button>
            </div>

            <div className="col-md-3">
              <img
                src={SignatureClientGiftBox}
                alt="Personalized Client Gift Box"
                className="img-fluid"
                height={400}
              />
              <h5>Personalized Client Gift Box</h5>
              <button
                type="button"
                className="btn btn-primary mt-3 corporate-quote"
                onClick={() => {
                  document.getElementById('corporate-enquiry')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Request a Quote
              </button>
            </div>

            <div className="col-md-3">
              <img
                src={SignatureFestiveHamper}
                alt="Festive Corporate Hamper"
                className="img-fluid"
              />
              <h5>Festive Corporate Hamper</h5>
              <button
                type="button"
                className="btn btn-primary mt-3 corporate-quote"
                onClick={() => {
                  document.getElementById('corporate-enquiry')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Request a Quote
              </button>
            </div>

          </div>
        </div>

        {/* How It Works */}
        <div className="container py-5 align-items-center rounded-3 border shadow-lg">

          <div className="text-center mb-5">
            <h3 className="fw-bold">How It Works</h3>
            <p className="text-muted">
              A simple 4 step process to get customized corporate gifts.
            </p>
          </div>

          <div className="row g-4">

            <div className="col-md-3 d-flex">
              <div className="card h-100 p-4 shadow-sm rounded-3 text-center">
                <span className="badge bg-danger rounded-circle p-3 mx-auto">
                  01
                </span>
                <h5 className="fw-bold mt-3">Share Your Requirements</h5>
                <p className="text-muted mb-0">
                  Tell us about products, quantity and customization needs.
                </p>
              </div>
            </div>

            <div className="col-md-3 d-flex">
              <div className="card h-100 p-4 shadow-sm rounded-3 text-center">
                <span className="badge bg-danger rounded-circle p-3 mx-auto">
                  02
                </span>
                <h5 className="fw-bold mt-3">Receive a Quotation</h5>
                <p className="text-muted mb-0">
                  Get pricing details based on your requirements.
                </p>
              </div>
            </div>

            <div className="col-md-3 d-flex">
              <div className="card h-100 p-4 shadow-sm rounded-3 text-center">
                <span className="badge bg-danger rounded-circle p-3 mx-auto">
                  03
                </span>
                <h5 className="fw-bold mt-3">Confirm Customization</h5>
                <p className="text-muted mb-0">
                  Finalize branding, designs and personalizations.
                </p>
              </div>
            </div>

            <div className="col-md-3 d-flex">
              <div className="card h-100 p-4 shadow-sm rounded-3 text-center">
                <span className="badge bg-danger rounded-circle p-3 mx-auto">
                  04
                </span>
                <h5 className="fw-bold mt-3">Finalize the Order</h5>
                <p className="text-muted mb-0">
                  Confirm your order details and delivery requirements.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Corporate Enquiry Form */}
        <div id="corporate-enquiry" className="py-5 bg-light container">

          <h3 className="text-center text-dark fw-bold mb-4">
            Corporate Enquiry Form
          </h3>

          <div className="card p-4 shadow rounded-3">

            {submitted && (
              <div className="alert alert-success">
                Thank you! We will contact you with a quotation soon.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="row g-3">

              <div className="col-md-6 form-label">
                <label className="required">Full Name</label>
                <input
                  className="form-control"
                  type="text"
                  placeholder="Enter Your Name"
                  {...register("name", { required: "Name is required" })}
                />
                {errors.name&& (
                  <p className="text-danger">{errors.name.message}</p>
                )}
              </div>

              <div className="col-md-6 form-label">
                <label className="required">Company Name</label>
                <input
                  className="form-control"
                  type="text"
                  placeholder="Enter Company Name"
                  {...register("companyName", { required: "Company Name is required" })}
                />
                {errors.companyName && (
                  <p className="text-danger">{errors.companyName.message}</p>
                )}
              </div>

              <div className="col-md-6 form-label">
                <label className="required">Work Email</label>
                <input
                  className="form-control"
                  type="email"
                  placeholder="Enter Your Work Email"
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^\S+@\S+\.\S+$/,
                      message: "Enter a valid email"
                    }
                  })}
                />
                {errors.email && (
                  <p className="text-danger">{errors.email.message}</p>
                )}
              </div>

              <div className="col-md-6 form-label">
                <label className="required">Phone Number</label>
                <input
                  className="form-control"
                  type="tel"
                  placeholder="Enter 10-digit Phone Number"
                  {...register("phone", {
                    required: "Phone Number is required",
                    pattern: {
                      value: /^[6-9]\d{9}$/,
                      message: "Enter a valid 10-digit mobile number"
                    }
                  })}
                />
                {errors.phone && (
                  <p className="text-danger">{errors.phone.message}</p>
                )}
              </div>

              <div className="col-md-6 form-label">
                <label className="required">Product / Requirement</label>
                <select
                  {...register("product", { required: "Please select a product" })}
                  className="form-control"
                >
                  <option value="">Select Product</option>
                  <option value="Welcome Kits">Welcome Kits</option>
                  <option value="Employee Gifts">Employee Gifts</option>
                  <option value="Client Gifts">Client Gifts</option>
                  <option value="Event Merchandise">Event Merchandise</option>
                  <option value="Festive Hampers">Festive Hampers</option>
                </select>
                {errors.product && (
                  <p className="text-danger">{errors.product.message}</p>
                )}
              </div>

              <div className="col-md-6 form-label">
                <label className="required">Estimated Quantity</label>
                <input
                  className="form-control"
                  type="number"
                  placeholder="Enter Quantity"
                  {...register("quantity", {
                    required: "Quantity is required",
                    min: { value: 1, message: "Minimum quantity is 1" }
                  })}
                />
                {errors.quantity && (
                  <p className="text-danger">{errors.quantity.message}</p>
                )}
              </div>

              <div className="col-md-6 form-label">
                <label>Budget Range</label>
                <select
                  {...register("budget", { required: "Select your budget range" })}
                  className="form-select"
                >
                  <option value="">Select Budget</option>
                  <option value="Below 5000">Below ₹5,000</option>
                  <option value="5000-10000">₹5,000 - ₹10,000</option>
                  <option value="10000-25000">₹10,000 - ₹25,000</option>
                  <option value="Above 25000">Above ₹25,000</option>
                </select>
                {errors.budget && (
                  <small className="text-danger">{errors.budget.message}</small>
                )}
              </div>

              <div className="col-md-6 form-label">
                <label className="required">Delivery City</label>
                <input
                  className="form-control"
                  type="text"
                  placeholder="Enter Delivery City"
                  {...register("city", { required: "Delivery city is required" })}
                />
                {errors.city && (
                  <p className="text-danger">{errors.city.message}</p>
                )}
              </div>

              <div className="col-md-6 form-label">
                <label>Message</label>
                <textarea
                  className="form-control"
                  placeholder="Tell us about your requirements"
                  {...register("message")}
                />
              </div>

              <div className="col-md-6 form-label">
                <button type="submit" className="btn btn-primary me-4">
                  Submit Enquiry
                </button>

                <button
                  type="reset"
                  className="btn btn-warning"
                  onClick={() => {
                    reset();
                    setSubmitted(false);
                  }}
                >
                  Reset
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>
    </section>
  );
}

export default CorporateGifts;
