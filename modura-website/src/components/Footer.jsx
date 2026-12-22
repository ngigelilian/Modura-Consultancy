import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import { COMPANY, CONTACT, PLACEHOLDERS, NAV_LINKS } from '../data/siteConfig.js';
import { SERVICES } from '../data/content.js';

function Value({ value, placeholder, href }) {
  if (!value) return <span className="footer__placeholder">{placeholder}</span>;
  return href ? <a href={href}>{value}</a> : <span>{value}</span>;
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer__grid">
        <div>
          <Logo />
          <p style={{ marginTop: 20 }}>{COMPANY.description}</p>
        </div>

        <div>
          <h4>Navigate</h4>
          <ul className="footer__list">
            {NAV_LINKS.map((l) => (
              <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Services</h4>
          <ul className="footer__list">
            {SERVICES.map((s) => (
              <li key={s.id}><Link to={`/services#${s.id}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul className="footer__list">
            <li><Value value={CONTACT.email} placeholder={PLACEHOLDERS.email} href={`mailto:${CONTACT.email}`} /></li>
            <li><Value value={CONTACT.phone} placeholder={PLACEHOLDERS.phone} href={`tel:${CONTACT.phone}`} /></li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</span>
        <span>{COMPANY.tagline}</span>
      </div>
    </footer>
  );
}
