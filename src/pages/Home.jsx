
import { Link } from 'react-router-dom';

import HomeHeroBanner from '../assets/Images/home-hero-banner.webp';
import HandmadeCeramicMug from '../assets/Images/handmade-ceramic-mug.jpg';
import HandmadeJuteBag from '../assets/Images/handmade-jute-bag.jpg';
import PersonalizedPhotoFrame from '../assets/Images/personalized-photo-frame.webp';
import HandcraftedWoodenPen from '../assets/Images/handcrafted-wooden-pen.avif';
import FestiveGiftHamper from '../assets/Images/festive-gift-hamper.avif';
import CorporateGiftKit from '../assets/Images/corporate-gift-kit.webp';
import EmployeeAppreciationHamper from '../assets/Images/employee-appreciation-hamper.jpg';
import FestiveGiftCollection from '../assets/Images/festive-gift-collection.webp';

function Home() {
  return (
    <div>

      {/* Hero Section */}
      <div
        className="hero"
        style={{ backgroundImage: `url(${HomeHeroBanner})` }}
      >
        <div className="container text-center mt-4">

          <h1 className="display-4 fw-bold hero-title">
            Make Every Gift Special
          </h1>

          <p className="lead mt-6 hero-description">
            Handmade products and customized corporate gifts, crafted with care.
          </p>

          <div className="hero-buttons">

            <Link to="/shop" className="btn btn-brand btn-lg me-3">
              Shop Handmade
            </Link>

            <Link to="/corporate-gifts" className="btn btn-outline-brand btn-lg">
              Explore Corporate Gifts
            </Link>

          </div>
        </div>
      </div>

      {/* Explore Our Collection */}
      <div className="container">

        <div>
          <h2 className="text-center p-3">
            Explore Our Collection
          </h2>

          <p className="text-center p-2">
            Discover unique handmade products for every occasion
          </p>
        </div>

        <div className="row">

          <div className="col-12 col-sm-6 col-md-3 text-center">
            <img
              src={HandmadeCeramicMug}
              alt="Home Décor"
              className="img-fluid"
              style={{ width: '100%', height: '280px', objectFit: 'cover' }}
            />
            <h5>Home Décor</h5>
            <Link to="/shop" className="btn btn-brand mb-3">
              Explore Now
            </Link>
          </div>

          <div className="col-12 col-sm-6 col-md-3 text-center">
            <img
              src={HandmadeJuteBag}
              alt="Accessories"
              className="img-fluid"
              style={{ width: '100%', height: '280px', objectFit: 'cover' }}
            />
            <h5>Accessories</h5>
            <Link to="/shop" className="btn btn-brand mb-3">
              Explore Now
            </Link>
          </div>

          <div className="col-12 col-sm-6 col-md-3 text-center">
            <img
              src={PersonalizedPhotoFrame}
              alt="Personalized Gifts"
              className="img-fluid"
              style={{ width: '100%', height: '280px', objectFit: 'cover' }}
            />
            <h5>Personalized Gifts</h5>
            <Link to="/shop" className="btn btn-brand mb-3">
              Explore Now
            </Link>
          </div>

          <div className="col-12 col-sm-6 col-md-3 text-center">
            <img
              src={HandcraftedWoodenPen}
              alt="Stationery"
              className="img-fluid"
              style={{ width: '100%', height: '280px', objectFit: 'cover' }}
            />
            <h5>Stationery</h5>
            <Link to="/shop" className="btn btn-brand mb-3">
              Explore Now
            </Link>
          </div>

          <div className="col-12 col-sm-6 col-md-3 text-center">
            <img
              src={FestiveGiftHamper}
              alt="Gift Hampers"
              className="img-fluid"
              style={{ width: '100%', height: '280px', objectFit: 'cover' }}
            />
            <h5>Gift Hampers</h5>
            <Link to="/shop" className="btn btn-brand mb-3">
              Explore Now
            </Link>
          </div>

          <div className="col-12 col-sm-6 col-md-3 text-center">
            <img
              src={CorporateGiftKit}
              alt="Corporate Gift Kits"
              className="img-fluid"
              style={{ width: '100%', height: '280px', objectFit: 'cover' }}
            />
            <h5>Corporate Gift Kits</h5>
            <Link to="/shop" className="btn btn-brand mb-3">
              Explore Now
            </Link>
          </div>

          <div className="col-12 col-sm-6 col-md-3 text-center">
            <img
              src={EmployeeAppreciationHamper}
              alt="Employee Appreciation Gifts"
              className="img-fluid"
              style={{ width: '100%', height: '280px', objectFit: 'cover' }}
            />
            <h5>Employee Appreciation Gifts</h5>
            <Link to="/shop" className="btn btn-brand mb-3">
              Explore Now
            </Link>
          </div>

          <div className="col-12 col-sm-6 col-md-3 text-center">
            <img
              src={FestiveGiftCollection}
              alt="Festive Gifts"
              className="img-fluid"
              style={{ width: '100%', height: '280px', objectFit: 'cover' }}
            />
            <h5>Festive Gifts</h5>
            <Link to="/shop" className="btn btn-brand mb-3">
              Explore Now
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Home;
