import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white  site-navbar">
      <div className="container p-3">
        <Link className="navbar-brand fw-bold" to="/">
        <i className='bi bi-gift'></i>
        Handmade Gifts</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav mx-auto fs-6 gap-3">
            <li className="nav-item"><NavLink className="nav-link" to="/" end>Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/shop">Shop</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/corporate-gifts">Corporate Gifts</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/about">About</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/contact">Contact</NavLink></li>
          </ul>
          <Link to="/cart" className="cart-link">
  <i className="bi bi-bag"></i>
  <span className="ms-1">Cart</span>
</Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar