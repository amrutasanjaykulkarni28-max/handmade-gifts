
import { useForm } from 'react-hook-form'

function Contact() {
    const { register, handleSubmit, formState: { error } } = useForm()

    return (
        <section className="contact-section">
            <div className="container">

                {/* Contact Heading */}
                <div className="text-center mb-5">
                    <h1 className="contact-heading">Contact Us</h1>
                    <p className="contact-description">
                        We'd love to hear from you!
                    </p>
                    <p className="contact-description">
                        Have a question or need help choosing the perfect gift?
                        Get in touch with us.
                    </p>
                </div>

                <div className="row g-4">

                    {/* Contact Information */}
                    <div className="col-lg-5">
                        <div className="contact-info">
                            <h3>Get In Touch</h3>

                            <div className="contact-item">
                                <h4>Email Us</h4>
                                <p>Send us your queries.</p>
                            </div>

                            <div className="contact-item">
                                <h4>Call Us</h4>
                                <p>We are happy to help.</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="col-lg-7">
                        <div className="card contact-form-card">
                            <div className="card-body">

                                <h3>Send Us a Message</h3>

                                <form>
                                    <div className="mb-3">
                                        <label className="form-label">Name</label>
                                        <input type="text" className="form-control" placeholder="Your Name" />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Email</label>
                                        <input type="email" className="form-control" placeholder="Your Email" />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Subject</label>
                                        <input type="text" className="form-control" placeholder="Subject" />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">Your Message</label>
                                        <textarea className="form-control" rows="5" placeholder="Write your message"></textarea>
                                    </div>

                                    <button type="submit" className="contact-btn">
                                        Send Message
                                    </button>
                                </form>

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Contact
