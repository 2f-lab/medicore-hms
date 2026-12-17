import React from 'react';
import { Link } from 'react-router-dom';
import { Button, Field } from '../components/ui';
import { Activity, Shield, Users, Calendar, FileText, FlaskConical, Pill, Receipt, BarChart3, ArrowRight } from 'lucide-react';
import { HOSPITAL, DEMO_DISCLAIMER } from '../data/mock';

export function PublicHome() {
  return (
    <>
      <nav className="pub-nav">
        <div className="pub-nav-inner">
          <div className="pub-logo"><div className="pub-logo-mark">M</div> MediCore</div>
          <div className="pub-links">
            <Link to="/platform">Platform</Link>
            <Link to="/features">Features</Link>
            <Link to="/security">Security</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="pub-cta"><Link to="/login" className="btn btn-secondary btn-sm">Sign in</Link></div>
        </div>
      </nav>
      <main className="public">
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <h1>Modern Healthcare Management. Built Around Better Care.</h1>
              <p>Connect hospital operations, organize patient information and empower healthcare teams through one secure management platform.</p>
              <div className="hero-actions">
                <Link to="/platform" className="btn btn-primary">Explore Platform</Link>
                <Link to="/features" className="btn btn-secondary">Discover Features</Link>
              </div>
            </div>
            <div className="hero-visual">
              <div className="dash-mock">
                <div className="dash-mock-bar" />
                <div className="dash-mock-cards">
                  <div className="dash-mock-card" /><div className="dash-mock-card" /><div className="dash-mock-card" />
                </div>
                <div className="dash-mock-chart" />
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>One platform for the whole hospital</h2>
            <p className="lead">MediCore brings patient records, appointments, pharmacy, laboratory, billing and staff coordination into a single, well-organised workspace.</p>
            <div className="grid-3">
              {[
                ['Patient management', 'Registration, profiles, history and status in one place.', Users],
                ['Appointments', 'Scheduling, availability and status tracking.', Calendar],
                ['Electronic records', 'Structured clinical notes and history.', FileText],
                ['Pharmacy', 'Inventory, batches, expiry and dispensing.', Pill],
                ['Laboratory', 'Requests, queue and results.', FlaskConical],
                ['Billing', 'Invoices, payments and receipts in KES.', Receipt],
              ].map(([t, d, Icon]) => (
                <div className="feature-card" key={t}>
                  <div className="icon"><Icon size={22} /></div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <h2>Patient Privacy Is Not Optional.</h2>
            <p className="lead">Access to medical records must be controlled, traceable and limited to those who need it. MediCore is designed around that principle.</p>
            <div className="grid-3">
              {[
                ['Role-based access', 'Each role sees only the modules and data it needs.'],
                ['Secure authentication', 'Sign-in with multi-factor verification support.'],
                ['Audit trails', 'Every view and change to a record is logged.'],
                ['Controlled records', 'Clinical notes are separated from admin data.'],
                ['Encryption in transit', 'Data is protected on the way to and from the server.'],
                ['Access reviews', 'Administrators can review permissions and sessions.'],
              ].map(([t, d]) => (
                <div className="feature-card" key={t}>
                  <div className="icon"><Shield size={22} /></div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 20, fontSize: 12, color: 'var(--muted)' }}>Note: this is a demonstration product. No certifications or regulatory compliance are claimed.</p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2>A typical patient journey</h2>
            <p className="lead">From registration to billing, every step is tracked.</p>
            <div className="workflow">
              {['Registration', 'Appointment', 'Consultation', 'Laboratory', 'Prescription', 'Billing'].map((s, i, arr) => (
                <React.Fragment key={s}>
                  <div className="workflow-step"><div className="num">Step {i + 1}</div><h4>{s}</h4></div>
                  {i < arr.length - 1 && <div className="workflow-arrow">→</div>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <h2>About MediCore</h2>
            <p className="lead">MediCore is a healthcare technology platform designed to improve hospital coordination and operational efficiency across departments, staff and patients.</p>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="pub-logo" style={{ color: '#fff', marginBottom: 12 }}><div className="pub-logo-mark">M</div> MediCore</div>
              <p style={{ fontSize: 13, color: '#94a3b8', maxWidth: 280 }}>A demonstration hospital management platform. Fictional data only.</p>
            </div>
            <div>
              <h4>Product</h4>
              <Link to="/platform">Platform</Link>
              <Link to="/features">Features</Link>
              <Link to="/security">Security</Link>
            </div>
            <div>
              <h4>Company</h4>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div>
              <h4>Legal</h4>
              <a href="#">Privacy Policy (demo)</a>
              <a href="#">Terms of Use (demo)</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 MediCore (demonstration). {HOSPITAL.address}</span>
            <span>{HOSPITAL.phone}</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export function Platform() {
  const items = [
    ['Patient management', 'Registration, search, profiles and status.'],
    ['Appointment scheduling', 'Calendar, availability and reminders.'],
    ['Electronic medical records', 'Diagnoses, notes, history.'],
    ['Pharmacy management', 'Stock, batches, expiry, dispensing.'],
    ['Laboratory management', 'Requests, queue, results.'],
    ['Billing and invoicing', 'Charges, payments, receipts in KES.'],
    ['Staff management', 'Profiles and departments.'],
    ['Hospital analytics', 'Trends, utilisation and revenue.'],
  ];
  return <SimplePage title="Platform" lead="The major capabilities of MediCore.">
    <div className="grid-3">{items.map(([t,d]) => <div className="feature-card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
  </SimplePage>;
}

export function Features() { return <Platform />; }

export function Security() {
  return <SimplePage title="Security" lead="Patient privacy is not optional.">
    <div className="grid-3">
      {['Role-based access control','Secure authentication','Encryption in transit','Audit trails','Controlled access to records','Data protection'].map((t) => <div className="feature-card" key={t}><div className="icon"><Shield size={22}/></div><h3>{t}</h3><p>Designed into the platform from the start.</p></div>)}
    </div>
    <p style={{ marginTop: 20, fontSize: 12, color: 'var(--muted)' }}>This is a demonstration. No certifications are claimed.</p>
  </SimplePage>;
}

export function About() {
  return <SimplePage title="About MediCore" lead="A healthcare technology platform designed to improve hospital coordination and operational efficiency.">
    <div className="card card-pad">
      <p>MediCore is a demonstration hospital management system. It shows how a modern, secure, well-organised platform can support administrators, doctors, nurses, receptionists, pharmacists, laboratory staff and accountants.</p>
      <p style={{ color: 'var(--muted)', fontSize: 13 }}>All data is fictional. Not approved for real clinical use.</p>
    </div>
  </SimplePage>;
}

export function Contact() {
  const [sent, setSent] = React.useState(false);
  return (
    <SimplePage title="Contact" lead="Get in touch (demo contact details).">
      <div className="grid-2">
        <div className="card card-pad">
          <h3 style={{ marginTop: 0 }}>Contact details (demo)</h3>
          <p>{HOSPITAL.address}</p>
          <p>{HOSPITAL.phone}</p>
          <p>{HOSPITAL.email}</p>
        </div>
        <div className="card card-pad">
          {sent ? <div className="alert alert-success">Message received. Thank you (demo).</div> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <Field label="Name"><input required /></Field>
              <Field label="Email"><input type="email" required /></Field>
              <Field label="Message"><textarea required /></Field>
              <Button type="submit">Send</Button>
            </form>
          )}
        </div>
      </div>
    </SimplePage>
  );
}

function SimplePage({ title, lead, children }) {
  return (
    <>
      <nav className="pub-nav">
        <div className="pub-nav-inner">
          <div className="pub-logo"><div className="pub-logo-mark">M</div> MediCore</div>
          <div className="pub-links">
            <Link to="/platform">Platform</Link>
            <Link to="/features">Features</Link>
            <Link to="/security">Security</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="pub-cta"><Link to="/login" className="btn btn-secondary btn-sm">Sign in</Link></div>
        </div>
      </nav>
      <main className="public" style={{ flex: 1 }}>
        <section className="section">
          <div className="container">
            <h2>{title}</h2>
            <p className="lead">{lead}</p>
            {children}
          </div>
        </section>
      </main>
    </>
  );
}
