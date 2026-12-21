import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Modura Associates and Consultants Limited — home">
      <img 
        src="/images/logo.png" 
        alt="" 
        className="logo__mark" 
        aria-hidden="true" 
      />
      <span className="logo__text">
        <span className="logo__name">Modura</span>
        <span className="logo__sub">Associates &amp; Consultants</span>
      </span>
    </Link>
  );
}

