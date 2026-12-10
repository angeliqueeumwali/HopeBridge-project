import { useState, type FormEvent } from 'react';
import { config, SERVICES, RELOCATION_NOTE, TO_BE_ADDED } from '../config';
import { Img } from './ui';

export function Eligibility({ onScreening }: { onScreening: () => void }) {
  return (
    <section className="block" aria-labelledby="elig-title">
      <div className="wrap">
        <div className="card notice">
          <div>
            <h2 id="elig-title">Service Eligibility &amp; Quick Check</h2>
            <p>{RELOCATION_NOTE}</p>
          </div>
          <button className="btn" onClick={onScreening}>Start self-screening</button>
        </div>
      </div>
    </section>
  );
}

export function Commitment({ fullPage = false }: { fullPage?: boolean }) {
  return (
    <section id="commitment" className={'block' + (fullPage ? ' page-section' : '')} aria-labelledby="commitment-title">
      <div className="wrap">
        {fullPage && <a href="#/" className="back-link">← Back to Home</a>}
        <h2 id="commitment-title" className="section-title">About Us &amp; Our Commitment</h2>
        <div className="card pad" style={{ marginBottom: fullPage ? '1.25rem' : 0 }}>
          <p>HopeBridge Residential Care LLC was founded to provide compassionate, person-centered residential and community support for individuals with intellectual and developmental disabilities across Utah County and throughout Utah. We believe in the dignity, voice, and potential of every person we serve.</p>
          <p>Our dedicated team works closely with residents, families, support coordinators, and local communities to create safe, welcoming homes where every individual builds independence, lasting friendships, and a fulfilling life.</p>
          {!fullPage && <a href="#/about" className="btn btn-small" style={{ marginTop: '0.5rem' }}>Learn More About Us</a>}
        </div>
        {fullPage && (
          <div className="grid grid-2">
            <div className="card pad">
              <h3>Our Mission &amp; Values</h3>
              <ul>
                <li><strong>Person-Centered Dignity:</strong> Every care plan reflects the individual&apos;s personal choices, strengths, and life goals.</li>
                <li><strong>Safe, Nurturing Homes:</strong> Clean, accessible residential environments where residents feel truly at home.</li>
                <li><strong>Community Inclusion:</strong> Active engagement in employment, recreation, and neighborhood life across Utah County.</li>
              </ul>
            </div>
            <div className="card pad">
              <h3>Why Families Choose HopeBridge</h3>
              <p>Based in Saratoga Springs, Utah, our trained Direct Support Professionals provide consistent, respectful daily support tailored to each individual&apos;s needs—giving families peace of mind and empowering residents to thrive.</p>
              <div className="hero-actions" style={{ marginTop: '1rem' }}>
                <a className="btn" href="#/services">Explore Our Services</a>
                <a className="btn btn-light" href="#/contact">Contact Us</a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function Services({ fullPage = false }: { fullPage?: boolean }) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const filtered = SERVICES.filter((s) => !q || s.title.toLowerCase().includes(q) || s.text.toLowerCase().includes(q) || s.keywords.toLowerCase().includes(q));
  return (
    <section id="services" className={'block' + (fullPage ? ' page-section' : '')}>
      <div className="wrap">
        {fullPage && <a href="#/" className="back-link">← Back to Home</a>}
        <h2 className="section-title">Services We Offer</h2>
        <p className="muted">Discover our range of dedicated services designed to support and empower individuals with intellectual and developmental disabilities. Click Read More on any service for full details.</p>
        <div className="card pad" style={{ marginBottom: '1.25rem' }}>
          <input id="service-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search services..." style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '8px', border: '1px solid #cfc6b2' }} />
        </div>
        <div className="grid grid-2">
          {filtered.map((s) => (
            <article key={s.id} id={s.id} className="card service-card">
              <div className="media"><Img src={s.image} alt={s.title} /></div>
              <div className="card-body">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a className="btn btn-small" style={{ marginTop: '0.6rem', display: 'inline-block' }} href={'#/services/' + s.id}>Read More</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceDetail({ slug }: { slug: string }) {
  const service = SERVICES.find((s) => s.id === slug) || SERVICES[0];
  return (
    <section className="block page-section">
      <div className="wrap">
        <a href="#/services" className="back-link">← Back to All Services</a>
        <div className="card pad">
          <Img src={service.image} alt={service.title} style={{ width: '100%', maxHeight: '360px', objectFit: 'cover', borderRadius: '10px', marginBottom: '1.25rem' }} />
          <h1 className="section-title" style={{ marginBottom: '0.75rem' }}>{service.title}</h1>
          <p style={{ fontSize: '1.05rem', fontWeight: 500, marginBottom: '1rem' }}>{service.text}</p>
          <p style={{ lineHeight: 1.75, marginBottom: '1.5rem' }}>{service.details}</p>
          <div className="hero-actions">
            <a className="btn" href="#/contact">Inquire About {service.title}</a>
            <a className="btn btn-light" href="#/services">View Other Services</a>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Careers({ fullPage = false }: { fullPage?: boolean }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => { setStatus('idle'); setForm((f) => ({ ...f, [k]: e.target.value })); };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co{config.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: `New Caregiver Application — ${form.name}`, _captcha: 'false', Name: form.name, Email: form.email, Phone: form.phone, Experience: form.message || 'Not provided' }),
      });
      if (res.ok) { setStatus('sent'); setForm({ name: '', email: '', phone: '', message: '' }); } else setStatus('error');
    } catch { setStatus('error'); }
  };

  return (
    <section id="careers" className={'block' + (fullPage ? ' page-section' : '')}>
      <div className="wrap">
        {fullPage && <a href="#/" className="back-link">← Back to Home</a>}
        <h2 className="section-title">Join Our Team</h2>
        <div className="grid grid-2">
          <div className="card pad">
            <h3>Caregiver / Direct Support Professional</h3>
            <p className="muted">Location: Saratoga Springs &amp; Utah County, UT</p>
            <p>Become part of a compassionate team making a meaningful difference every day in the lives of adults with intellectual and developmental disabilities.</p>
            <ul>{config.caregiverJobDetails.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
          <div className="card pad">
            <h3>Apply Online</h3>
            <form onSubmit={submit} className="form">
              <label>Full name<input required value={form.name} onChange={set('name')} placeholder="Your full name" /></label>
              <label>Email<input required type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" /></label>
              <label>Phone<input required type="tel" value={form.phone} onChange={set('phone')} placeholder="(801) 555-0199" /></label>
              <label>Caregiving experience (optional)<textarea rows={4} value={form.message} onChange={set('message')} placeholder="Tell us about your background or availability..." /></label>
              <button className="btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send Application'}</button>
              {status === 'sent' && <div className="status-banner success"><strong>Application sent!</strong> Thanks for applying. We&apos;ve received your details and will be in touch soon with next steps.</div>}
              {status === 'error' && <div className="status-banner error">Something went wrong. Please try again or call {config.phone}.</div>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Donate({ fullPage = false }: { fullPage?: boolean }) {
  return (
    <section id="donate" className={'block' + (fullPage ? ' page-section' : '')} aria-labelledby="donate-title">
      <div className="wrap">
        {fullPage && <a href="#/" className="back-link">← Back to Home</a>}
        <h2 id="donate-title" className="section-title">Donate &amp; Support Our Mission</h2>
        <div className="grid grid-2">
          <div className="card pad">
            <h3>Join Us in Making a Positive Impact</h3>
            <p>Your generosity directly enriches the lives of individuals with intellectual and developmental disabilities in Utah County by funding adaptive equipment, recreational outings, skill-building tools, and community integration programs.</p>
            <ul>
              <li><strong>Financial Contributions:</strong> Sponsor resident activities, educational workshops, and independent living resources.</li>
              <li><strong>In-Kind &amp; Community Gifts:</strong> Donate art supplies, technology, recreational gear, or household furnishings.</li>
              <li><strong>Employer &amp; Community Partnerships:</strong> Partner with us to create inclusive jobs and volunteer opportunities.</li>
            </ul>
          </div>
          <div className="card pad">
            <h3>How to Contribute</h3>
            <p>To make a financial gift, arrange an in-kind donation, or partner with HopeBridge Residential Care LLC, please reach out to our team directly:</p>
            <p><strong>Phone:</strong> <a href={'tel:' + config.phone.replace(/[^+\d]/g, '')}>{config.phone}</a></p>
            {config.additionalPhone && <p><strong>Additional Phone:</strong> <a href={'tel:' + config.additionalPhone.replace(/[^+\d]/g, '')}>{config.additionalPhone}</a></p>}
            <p><strong>Email:</strong> <a href={'mailto:' + config.email}>{config.email}</a></p>
            <div className="hero-actions" style={{ marginTop: '1.25rem' }}>
              <a className="btn" href="#/contact">Send a Donation Inquiry</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Where() {
  return (
    <section id="where" className="block">
      <div className="wrap">
        <h2 className="section-title">Areas We Serve</h2>
        <div className="card pad">
          <h3>Utah County &amp; Across Utah</h3>
          <p>{RELOCATION_NOTE}</p>
        </div>
      </div>
    </section>
  );
}

export function Contact({ fullPage = false }: { fullPage?: boolean }) {
  const { phone, additionalPhone, email, address, location } = config;
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: 'Care Services Inquiry', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => { setStatus('idle'); setForm((f) => ({ ...f, [k]: e.target.value })); };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co{email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: `${form.topic} — ${form.name}`, _captcha: 'false', Name: form.name, Email: form.email, Phone: form.phone || 'Not provided', Topic: form.topic, Message: form.message }),
      });
      if (res.ok) { setStatus('sent'); setForm({ name: '', email: '', phone: '', topic: 'Care Services Inquiry', message: '' }); } else setStatus('error');
    } catch { setStatus('error'); }
  };

  return (
    <section id="contact" className={'block' + (fullPage ? ' page-section' : '')} aria-labelledby="contact-title">
      <div className="wrap">
        {fullPage && <a href="#/" className="back-link">← Back to Home</a>}
        <h2 id="contact-title" className="section-title">Contact Us</h2>
        <p className="muted">Have questions about our residential care services in Utah County, eligibility, careers, or donations? Reach out by phone or send us a message below.</p>
        <div className="grid grid-2">
          <div className="card pad contact-list">
            <h3>Get in Touch</h3>
            <p><strong>Phone:</strong> {phone ? <a href={'tel:' + phone.replace(/[^+\d]/g, '')}>{phone}</a> : TO_BE_ADDED}</p>
            {additionalPhone && <p><strong>Additional Phone:</strong> <a href={'tel:' + additionalPhone.replace(/[^+\d]/g, '')}>{additionalPhone}</a></p>}
            <p><strong>Email:</strong> {email ? <a href={'mailto:' + email}>{email}</a> : TO_BE_ADDED}</p>
            <p><strong>Address:</strong> {address || TO_BE_ADDED}</p>
            <p><strong>Service Area:</strong> {location}</p>
            <p className="muted small">Note: For urgent medical or safety emergencies, please contact local emergency services immediately.</p>
          </div>
          <div className="card pad">
            <h3>Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="form">
              <label>Full name<input required value={form.name} onChange={set('name')} placeholder="Your name" /></label>
              <label>Email<input required type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" /></label>
              <label>Phone (optional)<input type="tel" value={form.phone} onChange={set('phone')} placeholder="(801) 555-0199" /></label>
              <label>How can we help?
                <select value={form.topic} onChange={set('topic')}>
                  <option>Care Services Inquiry</option>
                  <option>Careers &amp; Caregiver Applications</option>
                  <option>Donations &amp; Community Partnerships</option>
                  <option>General Question</option>
                </select>
              </label>
              <label>Message<textarea required rows={4} value={form.message} onChange={set('message')} placeholder="Tell us how we can support you or your loved one..." /></label>
              <button className="btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send Message'}</button>
              {status === 'sent' && <div className="status-banner success"><strong>Message received!</strong> Thanks for reaching out. Our team typically replies within 24 hours.</div>}
              {status === 'error' && <div className="status-banner error">Something went wrong. Please try again or call {phone}.</div>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
