import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';

export default function NotFound() {
  return (
    <div className="page not-found">
      <Seo title="Page not found" description="The page you are looking for could not be found." />
      <div className="container">
        <span className="eyebrow">404</span>
        <h1 style={{ marginBottom: 20 }}>Page not found</h1>
        <p className="lead">The page you are looking for doesn’t exist or may have moved.</p>
        <Link to="/" className="btn btn--primary" style={{ marginTop: 16 }}>Back to Home</Link>
      </div>
    </div>
  );
}
