import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import CTASection from '../components/CTASection.jsx';
import { SERVICES } from '../data/content.js';

export default function Services() {
  return (
    <div className="page">
      <Seo
        title="Services"
        description="Strategic sourcing, cost optimisation, supplier management, procurement policies, contract and SLA management, logistics support and training from Modura."
      />

      <header className="page-header page-header--navy">
        <div className="container">
          <span className="eyebrow" style={{ color: 'var(--copper)' }}>Services</span>
          <h1>Practical consulting for stronger procurement.</h1>
          <p className="lead">
            We provide practical consulting solutions designed to strengthen procurement
            functions, optimise supply chain operations and create measurable business value.
          </p>
          <ul className="service-jump">
            {SERVICES.map((s) => (
              <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>
            ))}
          </ul>
        </div>
      </header>

      <section className="section--tight">
        <div className="container">
          {SERVICES.map((s, i) => (
            <article className="service-block" id={s.id} key={s.id}>
              <div>
                <span className="service-block__num">{String(i + 1).padStart(2, '0')}</span>
                <h2>{s.title}</h2>
              </div>
              <div>
                <p className="lead" style={{ marginBottom: 0 }}>{s.detail}</p>
                <h4>Challenges this addresses</h4>
                <ul>
                  {s.challenges.map((c) => <li key={c}>{c}</li>)}
                </ul>
                <h4>What you can expect</h4>
                <div className="service-block__outcome"><p>{s.outcome}</p></div>
                <Link to="/contact" className="link-arrow">
                  Discuss {s.title.split(' &')[0].toLowerCase()} <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
