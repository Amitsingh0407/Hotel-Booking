import { Link } from 'react-router-dom';
import { FEATURED_CITIES } from '../utils/constants';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  const cityLinks = FEATURED_CITIES.slice(0, 6);

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__col footer__col--brand">
          <Link to="/" className="footer__brand">
            🏨 Stay<span>Nest</span>
          </Link>
          <p className="footer__tagline">
            Discover and book premium hotels across India — powered by live
            data from the Hotel Search API.
          </p>
        </div>

        <div className="footer__col">
          <h4>Explore</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/hotels">All Hotels</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Popular Cities</h4>
          <ul>
            {cityLinks.map((city) => (
              <li key={city}>
                <Link to={`/hotels?location=${encodeURIComponent(city)}`}>{city}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Get in Touch</h4>
          <ul className="footer__contact">
            <li>📍 Noida, Uttar Pradesh, India</li>
            <li>✉️ hello@staynest.example</li>
            <li>📞 +91 98765 43210</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© {year} StayNest. All rights reserved.</p>
        <p className="footer__credit">Data courtesy of the Hotel Search API Playground.</p>
      </div>
    </footer>
  );
}
