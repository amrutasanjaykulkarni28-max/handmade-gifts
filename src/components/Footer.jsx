import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="bg-dark text-white pt-5 pb-3 mt-5">

            <div className="container">

                <div className="row">

                    {/* Brand */}
                    <div className="col-md-4 mb-4">
                        <h4 className="fw-bold">Handmade Gifts</h4>
                        <p className="text-light">
                            Discover beautiful handmade products
                            and customized gifts for every occasion.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold">Quick Links</h5>

                        <ul className="list-unstyled">
                            <li><Link className="text-white text-decoration-none" to="/">Home</Link></li>
                            <li><Link className="text-white text-decoration-none" to="/shop">Shop</Link></li>
                            <li><Link className="text-white text-decoration-none" to="/about">About</Link></li>
                            <li><Link className="text-white text-decoration-none" to="/corporate-gifts">Corporate Gifts</Link></li>
                            <li><Link className="text-white text-decoration-none" to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div className="col-md-4 mb-4">
                        <h5 className="fw-bold">Follow Us</h5>

                        <div className="d-flex gap-3">
                            <i className="bi bi-instagram fs-4"></i>
                            <i className="bi bi-facebook fs-4"></i>
                            <i className="bi bi-pinterest fs-4"></i>
                        </div>
                    </div>

                </div>

                <hr className="border-light" />

                <div className="text-center">
                    <p className="mb-0">
                        © 2026 Handmade Gifts. All Rights Reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;