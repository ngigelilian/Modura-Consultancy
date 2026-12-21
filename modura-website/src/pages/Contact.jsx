import { useState } from 'react';
import Seo from '../components/Seo.jsx';
import { SERVICES } from '../data/content.js';
import { CONTACT, PLACEHOLDERS } from '../data/siteConfig.js';

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

const EMPTY = {
  name: '', company: '', email: '', phone: '', service: '', subject: '', message: '', website: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your full name.';
  if (!v.company.trim()) e.company = 'Please enter your company or organisation.';
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (!v.service) e.service = 'Please select a service of interest.';
  if (!v.subject.trim()) e.subject = 'Please enter a subject.';
  if (!v.message.trim()) e.message = 'Please enter a message.';
  return e;
}

function Field({ id, label, required, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}{required && <span className="req" aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && <p className="field__error" id={`${id}-error`}>{error}</p>}
    </div>
  );
}

function ContactValue({ value, placeholder, href }) {
  if (!value) return <span className="placeholder">{placeholder}</span>;
  return href ? <a href={href}>{value}</a> : <>{value}</>;
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }));
  const aria = (k) => ({
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `${k}-error` : undefined,
  });

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus('idle');
      return;
    }
    // Honeypot: bots fill the hidden field; pretend success and drop it.
    if (values.website) {
      setStatus('success');
      setValues(EMPTY);
      return;
    }
    if (!ENDPOINT) {
      setStatus('error');
      setErrorMsg(
        'The enquiry form is not connected yet, so your message was not sent. Please contact us directly using the details on this page.'
      );
      return;
    }
    setStatus('sending');
    try {
      const { website, ...payload } = values;
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setValues(EMPTY);
    } catch {
      setStatus('error');
      setErrorMsg('Something went wrong and your enquiry was not sent. Please try again in a moment.');
    }
  }

  return (
    <div className="page">
      <Seo
        title="Contact Us"
        description="Get in touch with Modura to discuss procurement and supply chain support for your organisation."
      />

      <header className="page-header">
        <div className="container">
          <span className="eyebrow">Contact Us</span>
          <h1>Let’s Start a Conversation.</h1>
          <p className="lead">
            Whether you are looking to strengthen your procurement processes, improve supplier
            relationships or optimise your supply chain operations, we would be glad to understand
            your needs and explore how we can support your business.
          </p>
        </div>
      </header>

      <section className="section--tight">
        <div className="container contact-grid">
          <form className="form" onSubmit={onSubmit} noValidate>
            <Field id="name" label="Full Name" required error={errors.name}>
              <input id="name" type="text" autoComplete="name" value={values.name} onChange={set('name')} required {...aria('name')} />
            </Field>
            <Field id="company" label="Company / Organisation" required error={errors.company}>
              <input id="company" type="text" autoComplete="organization" value={values.company} onChange={set('company')} required {...aria('company')} />
            </Field>
            <Field id="email" label="Email Address" required error={errors.email}>
              <input id="email" type="email" autoComplete="email" value={values.email} onChange={set('email')} required {...aria('email')} />
            </Field>
            <Field id="phone" label="Phone Number">
              <input id="phone" type="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} />
            </Field>
            <div className="field field--full">
              <label htmlFor="service">Service of Interest<span className="req" aria-hidden="true"> *</span></label>
              <select id="service" value={values.service} onChange={set('service')} required {...aria('service')}>
                <option value="">Select a service</option>
                {SERVICES.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
              </select>
              {errors.service && <p className="field__error" id="service-error">{errors.service}</p>}
            </div>
            <div className="field field--full">
              <label htmlFor="subject">Subject<span className="req" aria-hidden="true"> *</span></label>
              <input id="subject" type="text" value={values.subject} onChange={set('subject')} required {...aria('subject')} />
              {errors.subject && <p className="field__error" id="subject-error">{errors.subject}</p>}
            </div>
            <div className="field field--full">
              <label htmlFor="message">Message<span className="req" aria-hidden="true"> *</span></label>
              <textarea id="message" value={values.message} onChange={set('message')} required {...aria('message')} />
              {errors.message && <p className="field__error" id="message-error">{errors.message}</p>}
            </div>

            <div className="honeypot" aria-hidden="true">
              <label htmlFor="website">Leave this field empty</label>
              <input id="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
            </div>

            <p className="form__notice">
              Privacy notice: the information you submit is used only to respond to your enquiry
              and is handled in line with applicable data protection law. We do not sell or share
              your details with third parties for marketing. Fields marked * are required.
            </p>

            {status === 'success' && (
              <p className="alert alert--success" role="status">
                Thank you. Your enquiry has been sent and we will be in touch soon.
              </p>
            )}
            {status === 'error' && (
              <p className="alert alert--error" role="alert">{errorMsg}</p>
            )}

            <div className="form__actions">
              <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send Enquiry'}
              </button>
            </div>
          </form>

          <aside className="contact-details" aria-label="Contact details">
            <h2>Contact details</h2>
            <dl>
              <div>
                <dt>Email</dt>
                <dd><ContactValue value={CONTACT.email} placeholder={PLACEHOLDERS.email} href={`mailto:${CONTACT.email}`} /></dd>
              </div>
              <div>
                <dt>Telephone</dt>
                <dd><ContactValue value={CONTACT.phone} placeholder={PLACEHOLDERS.phone} href={`tel:${CONTACT.phone}`} /></dd>
              </div>
              <div>
                <dt>Office</dt>
                <dd><ContactValue value={CONTACT.address} placeholder={PLACEHOLDERS.address} /></dd>
              </div>
              <div>
                <dt>LinkedIn</dt>
                <dd><ContactValue value={CONTACT.linkedin} placeholder={PLACEHOLDERS.linkedin} href={CONTACT.linkedin} /></dd>
              </div>
              <div>
                <dt>Social media</dt>
                <dd><span className="placeholder">{PLACEHOLDERS.social}</span></dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>
    </div>
  );
}
