import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import CTASection from '../components/CTASection.jsx';
import { INDUSTRIES } from '../data/content.js';

export default function Industries() {
  return (
    <div className="page">
      <Seo
        title="Industries"
        description="Modura supports organisations in manufacturing, transport and logistics, energy, construction, retail and distribution, SMEs and professional services."
      />

      <header className="page-header">
        <div className="container">
          <span className="eyebrow">Industries</span>
          <h1>Support shaped around your sector.</h1>
          <p className="lead">
            Our solutions are designed to support organisations across diverse industries,
            recognising the different operational demands, procurement requirements and supply
            chain challenges within each sector.
          </p>
        </div>
      </header>

      <section className="section--tight">
        <div className="container">
          {INDUSTRIES.map((ind, i) => (
            <article className="industry-row" key={ind.id} id={ind.id}>
              <span className="industry-row__num">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2>{ind.title}</h2>
              </div>
              <div>
                <p>{ind.intro}</p>
                <div className="industry-row__support">
                  <strong>How we can help</strong>
                  <p>{ind.support}</p>
                </div>
                <Link to="/contact" className="link-arrow">
                  Talk to us <span aria-hidden="true">→</span>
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
