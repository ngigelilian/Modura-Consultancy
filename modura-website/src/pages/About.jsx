import Seo from '../components/Seo.jsx';
import CTASection from '../components/CTASection.jsx';
import { VALUES, APPROACH_STEPS } from '../data/content.js';

export default function About() {
  return (
    <div className="page">
      <Seo
        title="About Us"
        description="Learn about Modura’s vision, mission and values, and our approach to procurement and supply chain consulting."
      />

      <header className="page-header">
        <div className="container">
          <span className="eyebrow">About Us</span>
          <h1>Strategic thinking, practical results.</h1>
          <p className="lead">
            Who we are, what we stand for and how we work with the businesses we support.
          </p>
        </div>
      </header>

      <section className="section" aria-labelledby="who-heading">
        <div className="container split split--top">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2 id="who-heading">Who We Are</h2>
          </div>
          <div className="prose">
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
          </div>
        </div>
      </section>

      <section aria-label="Vision and mission">
        <div className="statement">
          <div className="statement__item statement__item--navy">
            <span className="eyebrow" style={{ color: 'var(--copper)' }}>Direction</span>
            <h2>Our Vision</h2>
            <p>
              To be a leading procurement and supply chain consultancy recognised for transforming
              business operations through strategic thinking, innovative solutions and lasting
              value creation.
            </p>
          </div>
          <div className="statement__item statement__item--outline">
            <span className="eyebrow">Purpose</span>
            <h2>Our Mission</h2>
            <p>
              To empower businesses with the expertise, strategies and practical solutions needed
              to achieve procurement excellence, optimise supply chain performance and drive
              sustainable growth.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="values-heading">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What guides us</span>
            <h2 id="values-heading">Our Core Values</h2>
          </div>
          <ol className="values">
            {VALUES.map((v, i) => (
              <li key={v.title}>
                <span className="values__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--navy" aria-labelledby="approach-heading">
        <div className="container split split--top">
          <div>
            <span className="eyebrow" style={{ color: 'var(--copper)' }}>How we work</span>
            <h2 id="approach-heading" style={{ marginBottom: 24 }}>Our Approach</h2>
            <p>
              We believe effective consulting starts with understanding, not assumptions. Our
              approach combines analytical thinking, industry knowledge and practical
              implementation.
            </p>
          </div>
          <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {APPROACH_STEPS.map((s, i) => (
              <li
                key={s.title}
                style={{ display: 'flex', gap: 20, padding: '18px 0', borderBottom: '1px solid var(--line-light)', fontWeight: 600 }}
              >
                <span style={{ color: 'var(--copper)', fontSize: '0.8rem', letterSpacing: '0.1em', paddingTop: 4 }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {s.title}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
