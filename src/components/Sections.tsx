import { useState, type FormEvent } from 'react';
import { config, SERVICES, RELOCATION_NOTE, TO_BE_ADDED } from '../config';
import { Img, Modal } from './ui';

export function Eligibility({ onScreening }: { onScreening: () => void }) {
  return (
    <section className="block" aria-labelledby="elig-title">
      <div className="wrap">
        <div className="card notice">
          <div>
            <h2 id="elig-title">Service Eligibility Notice</h2>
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

export function Services() {
  return (
    <section id="services" className="block">
      <div className="wrap">
        <h2 className="section-title">Our Services</h2>
        <div className="grid grid-2">
          {SERVICES.map((s) => (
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
    const subject = 'Caregiver application';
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
        <h2 className="section-title">Careers</h2>
        <div className="card job">
          <div>
            <h3>Caregiver</h3>
            <p className="muted">Location: Utah</p>
            {config.caregiverJobDetails.length > 0 ? (
              <ul>
                {config.caregiverJobDetails.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">Job details: {TO_BE_ADDED}</p>
            )}
          </div>
          <button className="btn" onClick={() => setOpen(true)}>
            Apply Now
          </button>
        </div>
      </div>

      {open && (
        <Modal title="Apply for Caregiver" onClose={close}>
          {config.email.trim() === '' ? (
            <div>
              <p>Online applications will open soon.</p>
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
                Message (optional)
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

export function Team() {
  const members = config.team;
  return (
    <section id="team" className="block">
      <div className="wrap">
        <h2 className="section-title">Our Team</h2>
        <div className="grid grid-3">
          {members.length > 0
            ? members.map((m) => (
                <div key={m.name} className="card team-card">
                  <div className="avatar" aria-hidden="true" />
                  <h3>{m.name}</h3>
                  <p className="muted">{m.role}</p>
                </div>
              ))
            : [1, 2, 3].map((n) => (
                <div key={n} className="card team-card">
                  <div className="avatar" aria-hidden="true" />
                  <h3>{TO_BE_ADDED}</h3>
                  <p className="muted">Team member</p>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}

export function Where() {
  return (
    <section id="where" className="block">
      <div className="wrap">
        <h2 className="section-title">Where We Work</h2>
        <div className="card pad">
          <h3>Utah</h3>
          <p>{RELOCATION_NOTE}</p>
          <h4>Cities</h4>
          {config.serviceCities.length > 0 ? (
            <ul className="city-list">
              {config.serviceCities.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          ) : (
            <p className="muted">Service cities: {TO_BE_ADDED}</p>
          )}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const { phone, email, address, location, social } = config;
  const links = Object.entries(social).filter(([, v]) => v.trim() !== '');
  return (
    <section id="contact" className="block">
      <div className="wrap">
        <h2 className="section-title">Contact</h2>
        <div className="card pad contact-list">
          <p>
            <strong>Phone:</strong> {phone ? <a href={'tel:' + phone.replace(/[^+\d]/g, '')}>{phone}</a> : TO_BE_ADDED}
          </p>
          <p>
            <strong>Email:</strong> {email ? <a href={'mailto:' + email}>{email}</a> : TO_BE_ADDED}
          </p>
          <p>
            <strong>Address:</strong> {address || TO_BE_ADDED}
          </p>
          <p>
            <strong>Location:</strong> {location}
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
          <p className="muted small">In an emergency, call 911.</p>
        </div>
      </div>
    </section>
  );
}
