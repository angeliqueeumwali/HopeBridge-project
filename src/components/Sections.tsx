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
          <button className="btn" onClick={onScreening}>Start self-screening</button>
        </div>
      </div>
    </section>
  );
}

export function Commitment() {
  return (
    <section id="commitment" className="block" aria-labelledby="commitment-title">
      <div className="wrap">
        <h2 id="commitment-title" className="section-title">About Us &amp; Our Commitment</h2>
        <div className="card pad">
          <p>HopeBridge Residential Care LLC provides compassionate, person-centered residential and community support for individuals with intellectual and developmental disabilities across Utah County.</p>
          <p>Our team works closely with residents, families, and local communities to create safe, welcoming homes where every individual builds independence and a fulfilling life.</p>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const filtered = SERVICES.filter((s) => !q || s.title.toLowerCase().includes(q) || s.text.toLowerCase().includes(q) || s.keywords.toLowerCase().includes(q));
  return (
    <section id="services" className="block">
      <div className="wrap">
        <h2 className="section-title">Services We Offer</h2>
        <p className="muted">Discover our range of dedicated services designed to support and empower individuals with intellectual and developmental disabilities in Utah County.</p>
        <div className="card pad" style={{ marginBottom: '1.25rem' }}>
          <input id="service-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search services..." style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '8px', border: '1px solid #cfc6b2' }} />
        </div>
        <div className="grid grid-2">
          {filtered.map((s) => (
            <article key={s.id} id={s.id} className="card service-card">
              <div className="media"><Img src={s.image} alt={s.title} /></div>
              <div className="card-body"><h3>{s.title}</h3><p>{s.text}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Careers() {
  const [open, setOpen] = useState(false);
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
    <section id="careers" className="block">
      <div className="wrap">
        <h2 className="section-title">Join Our Team</h2>
        <div className="card job">
          <div>
            <h3>Open Role: Caregiver / Direct Support Professional</h3>
            <p className="muted">Location: Saratoga Springs &amp; Utah County, UT</p>
            <ul>{config.caregiverJobDetails.map((d) => <li key={d}>{d}</li>)}</ul>
          </div>
          <button className="btn" onClick={() => setOpen(true)}>Apply Now</button>
        </div>
      </div>
      {open && (
        <Modal title="Apply to Join Our Team" onClose={() => { setOpen(false); setStatus('idle'); }}>
          <form onSubmit={submit} className="form">
            <label>Full name<input required value={form.name} onChange={set('name')} /></label>
            <label>Email<input required type="email" value={form.email} onChange={set('email')} /></label>
            <label>Phone<input required type="tel" value={form.phone} onChange={set('phone')} /></label>
            <label>Caregiving experience (optional)<textarea rows={3} value={form.message} onChange={set('message')} /></label>
            <button className="btn" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send application'}</button>
            {status === 'sent' && <div className="status-banner success"><strong>Application sent!</strong> Thanks for applying. We&apos;ve sent a confirmation email to you and will be in touch soon with next steps.</div>}
            {status === 'error' && <div className="status-banner error">Something went wrong. Please try again or call {config.phone}.</div>}
          </form>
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
        <h2 id="donate-title" className="section-title">Donate &amp; Support Our Mission</h2>
        <div className="card notice">
          <div>
            <h3>Join Us in Making a Positive Impact</h3>
            <p>Your generosity helps provide adaptive equipment, outings, and independent living support in Utah County.</p>
          </div>
          <div className="hero-actions">
            <button className="btn" onClick={() => setOpen(true)}>Donate / Contribute</button>
            <a className="btn btn-light" href="#contact">Contact Us</a>
          </div>
        </div>
      </div>
      {open && (
        <Modal title="Make a Donation" onClose={() => setOpen(false)}>
          <p>Contact us at <a href={'tel:' + config.phone.replace(/[^+\d]/g, '')}>{config.phone}</a> or <a href={'mailto:' + config.email}>{config.email}</a> to contribute.</p>
          <button className="btn" onClick={() => setOpen(false)}>Close</button>
        </Modal>
      )}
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
          <p>
            We primarily serve individuals and families in Utah County—centered in Saratoga Springs—and welcome
            inquiries from across the state of Utah. Reach out to our team to discuss how we can support you or your
            loved one.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { phone, email, address, location } = config;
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
    <section id="contact" className="block" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="section-title">Contact Us</h2>
        <div className="grid grid-2">
          <div className="card pad contact-list">
            <h3>Get in Touch</h3>
            <p><strong>Phone:</strong> {phone ? <a href={'tel:' + phone.replace(/[^+\d]/g, '')}>{phone}</a> : TO_BE_ADDED}</p>
            <p><strong>Email:</strong> {email ? <a href={'mailto:' + email}>{email}</a> : TO_BE_ADDED}</p>
            <p><strong>Address:</strong> {address || TO_BE_ADDED}</p>
            <p><strong>Service Area:</strong> {location}</p>
          </div>
          <div className="card pad">
            <h3>Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="form">
              <label>Full name<input required value={form.name} onChange={set('name')} /></label>
              <label>Email<input required type="email" value={form.email} onChange={set('email')} /></label>
              <label>Phone (optional)<input type="tel" value={form.phone} onChange={set('phone')} /></label>
              <label>How can we help?
                <select value={form.topic} onChange={set('topic')}>
                  <option>Care Services Inquiry</option>
                  <option>Careers &amp; Caregiver Applications</option>
                  <option>Donations &amp; Community Partnerships</option>
                  <option>General Question</option>
                </select>
              </label>
              <label>Message<textarea required rows={4} value={form.message} onChange={set('message')} /></label>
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

