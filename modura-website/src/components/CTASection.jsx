import { Link } from 'react-router-dom';

export default function CTASection({
  heading = 'Ready to Build Greater Business Value?',
  text = 'Let’s explore how better procurement decisions and stronger supply chain strategies can move your business forward.',
  button = 'Start a Conversation',
}) {
  return (
    <section className="section section--navy cta-band" aria-labelledby="cta-heading">
      <div className="container cta-band__inner">
        <div>
          <span className="eyebrow" style={{ color: 'var(--copper)' }}>Get in touch</span>
          <h2 id="cta-heading">{heading}</h2>
          <p>{text}</p>
        </div>
        <Link to="/contact" className="btn btn--primary">{button}</Link>
      </div>
    </section>
  );
}
