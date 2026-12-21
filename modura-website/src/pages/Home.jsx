import { Link } from 'react-router-dom';
import Seo from '../components/Seo.jsx';
import CTASection from '../components/CTASection.jsx';
import { SERVICES, INDUSTRIES, APPROACH_STEPS } from '../data/content.js';

const pad = (n) => String(n + 1).padStart(2, '0');

export default function Home() {
  return (
    <div className="page">
      <Seo
        title="Procurement & Supply Chain Consulting"
        description="Modura helps businesses make informed procurement decisions, build valuable supplier partnerships and strengthen supply chains for lasting results."
      />

      {/* Hero */}
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <span className="eyebrow">Procurement &amp; Supply Chain Consulting</span>
            <h1>Beyond Buying. Into Building Business Value.</h1>
            <p className="hero__sub">Better Decisions. Stronger Supply Chains. Greater Value.</p>
            <p className="lead">
              We transform procurement and supply chain complexities into strategic opportunities,
              helping businesses make informed decisions, build valuable partnerships and achieve
              lasting results.
            </p>
            <div className="hero__actions">
              <Link to="/contact" className="btn btn--primary">Request a Consultation</Link>
              <Link to="/services" className="btn btn--outline">Explore Our Services</Link>
            </div>
          </div>
          <div className="hero__image">
            <img src="/images/hero-network.svg" alt="Abstract illustration of a connected supply network" width="800" height="900" />
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="section section--rule" aria-labelledby="who-heading">
        <div className="container split">
          <div className="split__image">
            <img src="/images/structure.svg" alt="Abstract layered blocks suggesting structured processes" width="800" height="640" loading="lazy" />
          </div>
          <div>
            <span className="eyebrow">About Modura</span>
            <h2 id="who-heading" style={{ marginBottom: 24 }}>Who We Are</h2>
            <p>
              Modura Consultants is a procurement and supply chain consulting firm providing
              strategic advisory and practical solutions to businesses seeking to improve how they
              source, procure, manage suppliers and coordinate their supply chain operations.
            </p>
            <p>
              We recognise that every organisation has unique operational demands, commercial
              priorities and challenges. Our approach is therefore centred on understanding the
              needs of each business and developing solutions that are relevant, practical and
              sustainable.
            </p>
            <p>
              We go beyond addressing immediate procurement needs. We focus on building systems,
              strengthening processes and creating relationships that contribute to lasting
              business value.
            </p>
            <Link to="/about" className="link-arrow">Learn More About Us <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section--rule" aria-labelledby="services-heading">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What we do</span>
            <h2 id="services-heading">Our Services</h2>
            <p className="lead">
              We provide practical consulting solutions designed to strengthen procurement
              functions, optimise supply chain operations and create measurable business value.
            </p>
          </div>
          <div className="grid-3">
            {SERVICES.map((s, i) => (
              <article className="grid-3__item" key={s.id}>
                <span className="grid-3__num">{pad(i)}</span>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
              </article>
            ))}
            <div className="grid-3__item grid-3__item--cta">
              <h3>See each service in detail</h3>
              <p>Challenges addressed and outcomes you can expect.</p>
              <Link to="/services" className="link-arrow">Explore Services <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section section--navy" aria-labelledby="industries-heading">
        <div className="container">
          <div className="industries-head">
            <div className="section-head">
              <span className="eyebrow" style={{ color: 'var(--copper)' }}>Sectors</span>
              <h2 id="industries-heading">Industries We Serve</h2>
              <p className="lead">
                Our solutions are designed to support organisations across diverse industries,
                recognising the different operational demands, procurement requirements and supply
                chain challenges within each sector.
              </p>
            </div>
            <Link to="/industries" className="link-arrow">View Industries <span aria-hidden="true">→</span></Link>
          </div>
          <ul className="industry-list">
            {INDUSTRIES.map((ind, i) => (
              <li key={ind.id}><span>{pad(i)}</span>{ind.title}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Approach */}
      <section className="section" aria-labelledby="approach-heading">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our approach</span>
            <h2 id="approach-heading">Understanding First. Solutions That Deliver.</h2>
            <p>
              We believe effective consulting starts with understanding, not assumptions. Our
              approach combines analytical thinking, industry knowledge and practical
              implementation.
            </p>
            <p>
              We take time to understand each organisation’s needs, identify opportunities for
              improvement and develop solutions that support operational efficiency and
              sustainable business growth.
            </p>
          </div>
          <ol className="steps">
            {APPROACH_STEPS.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
