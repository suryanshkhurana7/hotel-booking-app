import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label="StayScout home">
          <span className="navbar__mark" aria-hidden="true">✈</span>
          <span className="navbar__wordmark">
            Stay<em>Scout</em>
          </span>
        </Link>
        <span className="navbar__tagline">500 stays across 12 Indian cities</span>
      </div>
    </header>
  );
}
