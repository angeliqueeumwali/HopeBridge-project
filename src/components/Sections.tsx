import { useState, type FormEvent } from 'react';
import { config, SERVICES, RELOCATION_NOTE, TO_BE_ADDED } from '../config';
import { Img, Modal } from './ui';

export function Eligibility({ onScreening }: { onScreening: () => void }) {
  return (
    <section className="block" aria-labelledby="elig-title">
      <div className="wrap">
        <div className="card notice">
          <div>
            <h2 id="elig-title">Service Eligibility &amp; Quick Check</h2>
            <p>{RELOCATION_NOTE}</p>
          </div>
          <button className="btn" onClick={onScreening}>
            Start self-screening
          </button>
        </div>
      </div>
    </section>
  );
}

export function Commitment() {
  return (
    <section id="commitment" className="block" aria-labelledby="commitment-title">
      <div className="wrap">
        <h2 id="commitment-title" className="section-title">
          About Us &amp; Our Commitment
        </h2>
        <div className="card pad">
          <p>
            HopeBridge Residential Care LLC was founded to provide compassionate, person-centered residential and
            community support for individuals with intellectual and developmental disabilities across Utah. We believe
            in the dignity, voice, and potential of every person we serve.
          </p>
          <p>
            Our team works closely with residents, families, and local communities to create safe, welcoming homes
            where every individual builds independence, lasting friendships, and a fulfilling life.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const filtered = SERVICES.filter(
    (s) =>
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.text.toLowerCase().includes(q) ||
      s.keywords.toLowerCase().includes(q)
  );

  return (
    <section id="services" className="block">
      <div className="wrap">
        <h2 className="section-title">Services We Offer</h2>
        <p className="muted">
          Explore our person-centered programs designed to support and empower individuals with intellectual and
          developmental disabilities in Utah.
        </p>
        <div className="card pad" style={{ marginBottom: '1.25rem' }}>
          <label htmlFor="service-search" style={{ display: 'block', fontWeight: 600, marginBottom: '0.4rem' }}>
            Search services or support topics
          </label>
          <input
            id="service-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type e.g. residential, job coaching, respite, community living..."
            style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '8px', border: '1px solid #cfc6b2' }}
          />
        </div>
        {filtered.length > 0 ? (
          <div className="grid grid-2">
            {filtered.map((s) => (
              <article key={s.title} className="card service-card">
                <div className="media">
                  <Img src={s.image} alt={s.title} />
                </div>
                <div className="card-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="card pad">
            <p>
              No services matched &ldquo;{query}&rdquo;. Try searching for <strong>residential</strong>,{' '}
              <strong>employment</strong>, <strong>respite</strong>, or <strong>living</strong>, or{' '}
              <a href="#contact">contact us directly</a>.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export function Careers() {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const close = () => setOpen(false);
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const subject = 'Caregiver Application - HopeBridge';
    const body = [
      'Full name: ' + form.name,
      'Email: ' + form.email,
      'Phone: ' + form.phone,
      '',
      'Message:',
      form.message,
    ].join('\n');
    window.location.href =
      'mailto:' + config.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  };

  return (
    <section id="careers" className="block">
      <div className="wrap">
        <h2 className="section-title">Join Our Team</h2>
        <div className="card pad" style={{ marginBottom: '1rem' }}>
          <h3>Why Join HopeBridge</h3>
          <p>
            Joining HopeBridge Residential Care LLC means becoming part of a compassionate community dedicated to
            making a real difference every day. Together, we create a positive, inclusive environment where our staff
            feel supported and the individuals we serve are empowered to reach their fullest potential.
          </p>
        </div>
        <div className="card job">
          <div>
            <h3>Open Role: Caregiver / Direct Support Professional</h3>
            <p className="muted">Location: Utah</p>
            <ul>
              {config.caregiverJobDetails.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <button className="btn" onClick={() => setOpen(true)}>
            Apply Now
          </button>
        </div>
      </div>
      {open && (
        <Modal title="Apply to Join Our Team" onClose={close}>
          {config.email.trim() === '' ? (
            <div>
              <p>
                We are actively welcoming caring professionals in Utah! Please call us at{' '}
                {config.phone ? (
                  <a href={'tel:' + config.phone.replace(/[^+\d]/g, '')}>{config.phone}</a>
                ) : (
                  'our office'
                )}{' '}
                to apply directly while online form routing is being finalized.
              </p>
              <button className="btn" onClick={close}>
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="form">
              <label>
                Full name
                <input required value={form.name} onChange={set('name')} autoComplete="name" />
              </label>
              <label>
                Email
                <input required type="email" value={form.email} onChange={set('email')} autoComplete="email" />
              </label>
              <label>
                Phone
                <input required type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
              </label>
              <label>
                Tell us about your caregiving experience (optional)
                <textarea rows={4} value={form.message} onChange={set('message')} />
              </label>
              <button className="btn" type="submit">
                Send application
              </button>
              <p className="muted small">This opens your email app with your details filled in.</p>
            </form>
          )}
        </Modal>
      )}
    </section>
  );
}
export function Donate() {
  const [open, setOpen] = useState(false);

  return (
    <section id="donate" className="block" aria-labelledby="donate-title">
      <div className="wrap">
        <h2 id="donate-title" className="section-title">
          Donate &amp; Support Our Mission
        </h2>
        <div className="card notice">
          <div>
            <h3>Join Us in Making a Positive Impact</h3>
            <p>
              Your generosity helps us provide adaptive equipment, recreational outings, skill-building materials, and
              enriching community experiences for individuals with intellectual and developmental disabilities in Utah.
            </p>
            <ul>
              <li>
                <strong>Financial Contributions:</strong> Directly fund resident activities and independent living
                programs.
              </li>
              <li>
                <strong>In-Kind &amp; Community Gifts:</strong> Technology, art supplies, recreational gear, and
                household items.
              </li>
              <li>
                <strong>Community Partnerships:</strong> Local employers and volunteers creating inclusive
                opportunities.
              </li>
            </ul>
          </div>
          <div className="hero-actions">
            {config.donationUrl ? (
              <a className="btn" href={config.donationUrl} target="_blank" rel="noopener noreferrer">
                Donate Now
              </a>
            ) : (
              <button className="btn" onClick={() => setOpen(true)}>
                Donate / Contribute
              </button>
            )}
            <a className="btn btn-light" href="#contact">
              Contact Us
            </a>
          </div>
        </div>
      </div>
      {open && (
        <Modal title="Make a Donation or Community Contribution" onClose={() => setOpen(false)}>
          <div>
            <p>
              Thank you for helping HopeBridge Residential Care LLC empower individuals in Utah. To make a financial
              contribution, donate items, or discuss a community partnership, please reach out to our team directly:
            </p>
            {config.phone && (
              <p>
                <strong>Phone:</strong> <a href={'tel:' + config.phone.replace(/[^+\d]/g, '')}>{config.phone}</a>
              </p>
            )}
            {config.email && (
              <p>
                <strong>Email:</strong> <a href={'mailto:' + config.email}>{config.email}</a>
              </p>
            )}
            <div className="hero-actions">
              <a className="btn" href="#contact" onClick={() => setOpen(false)}>
                View Full Contact Info
              </a>
              <button className="btn btn-light" onClick={() => setOpen(false)}>
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}

export function Where() {
  return (
    <section id="where" className="block">
      <div className="wrap">
        <h2 className="section-title">Where We Work</h2>
        <div className="card pad">
          <h3>Utah Service Area</h3>
          <p>{RELOCATION_NOTE}</p>
          {config.serviceCities.length > 0 && (
            <>
              <h4>Cities Served</h4>
              <ul className="city-list">
                {config.serviceCities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { phone, email, address, location, social } = config;
  const links = Object.entries(social).filter(([, v]) => v.trim() !== '');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Care Services Inquiry',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => {
    setSent(false);
    setForm((f) => ({ ...f, [k]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim() !== '') {
      const subject = `${form.topic} — ${form.name}`;
      const body = [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Phone: ${form.phone || 'Not provided'}`,
        `Topic: ${form.topic}`,
        '',
        'Message:',
        form.message,
      ].join('\n');
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    setSent(true);
  };

  return (
    <section id="contact" className="block" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="section-title">
          Contact Us
        </h2>
        <p className="muted">
          Have questions about our residential care services, eligibility in Utah, careers, or donations? Reach out by
          phone or send us a message below.
        </p>
        <div className="grid grid-2">
          <div className="card pad contact-list">
            <h3>Get in Touch</h3>
            <p>
              <strong>Phone:</strong>{' '}
              {phone ? <a href={'tel:' + phone.replace(/[^+\d]/g, '')}>{phone}</a> : TO_BE_ADDED}
            </p>
            <p>
              <strong>Email:</strong> {email ? <a href={'mailto:' + email}>{email}</a> : TO_BE_ADDED}
            </p>
            <p>
              <strong>Address:</strong> {address || TO_BE_ADDED}
            </p>
            <p>
              <strong>Service Area:</strong> {location}
            </p>
            {links.length > 0 && (
              <p>
                <strong>Social:</strong>{' '}
                {links.map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="social">
                    {name}
                  </a>
                ))}
              </p>
            )}
            <p className="muted small">
              Note: For urgent medical or safety emergencies, please contact local emergency services immediately.
            </p>
          </div>
          <div className="card pad">
            <h3>Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="form">
              <label>
                Full name
                <input required value={form.name} onChange={set('name')} autoComplete="name" placeholder="Your name" />
              </label>
              <label>
                Email
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  autoComplete="email"
                  placeholder="you@example.com"
                />
              </label>
              <label>
                Phone (optional)
                <input
                  type="tel"
                  value={form.phone}
                  onChange={set('phone')}
                  autoComplete="tel"
                  placeholder="(801) 555-0199"
                />
              </label>
              <label>
                How can we help?
                <select value={form.topic} onChange={set('topic')}>
                  <option value="Care Services Inquiry">Care Services Inquiry</option>
                  <option value="Eligibility & Relocation Guidance">Eligibility &amp; Relocation Guidance</option>
                  <option value="Join Our Team / Careers">Join Our Team / Careers</option>
                  <option value="Donations & Community Partnerships">Donations &amp; Community Partnerships</option>
                  <option value="General Question">General Question</option>
                </select>
              </label>
              <label>
                Message
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={set('message')}
                  placeholder="Tell us a little about what you are looking for..."
                />
              </label>
              <button className="btn" type="submit">
                Send Message
              </button>
              {sent && (
                <p className="muted small" role="status">
                  {email.trim() !== ''
                    ? 'Your email app has been opened with your message ready to send.'
                    : `Thank you, ${form.name}! Online form routing is being connected—for immediate assistance, please call us at ${phone || 'our office'}.`}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
