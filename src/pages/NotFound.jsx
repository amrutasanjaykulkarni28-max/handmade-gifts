import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="not-found-page">
            <div className="not-found-content">
                <h1>404</h1>

                <h2>Oops! Page Not Found</h2>

                <p>
                    The page you are looking for might have been
                    removed, renamed, or is temporarily unavailable.
                </p>

                <Link to="/" className="not-found-btn">
                    <i className="bi bi-house-door me-2"></i>
                    Back to Home
                </Link>
            </div>
        </div>
    );
}

export default NotFound;