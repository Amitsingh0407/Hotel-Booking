import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import './NotFound.css';

export default function NotFound() {
  return (
    <PageTransition>
      <div className="not-found container">
        <div className="not-found__icon">🧳</div>
        <h1>404</h1>
        <h2>Looks like this room is out of service</h2>
        <p>The page you're looking for doesn't exist or may have been moved.</p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary">
            Back to Home
          </Link>
          <Link to="/hotels" className="btn btn--secondary">
            Browse Hotels
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
