import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/common/UI';
import './Landing.css';

const SERVICES = [
  { tag:'IaaS', icon:'🖥️', color:'var(--sky)',   title:'Infrastructure as a Service',
    desc:'Virtualized compute, storage & networking with maximum control over your infrastructure.',
    feats:['VM provisioning & management','Block & object storage','Software-defined networking','Bring your own OS & middleware'] },
  { tag:'PaaS', icon:'⚙️', color:'var(--teal)',  title:'Platform as a Service',
    desc:'Full dev platform — deploy apps without managing servers. Focus purely on code.',
    feats:['One-click deploy & auto-scaling','CI/CD pipeline integration','Runtime & middleware included','Full app lifecycle management'] },
  { tag:'SaaS', icon:'☁️', color:'var(--amber)', title:'Software as a Service',
    desc:'Ready-to-use apps delivered via browser. iOS & Android mobile apps included.',
    feats:['Browser-based access anywhere','Automatic updates & patches','Native iOS & Android apps','Flexible subscription plans'] },
];

const FEATURES = [
  ['🔐','Auth & SSO','Azure AD, Google Identity & role-based access.'],
  ['📊','Monitoring','Nagios & Zabbix — CPU, mem, network, storage.'],
  ['💾','Backup & Recovery','Veeam/Commvault automated backup & restore.'],
  ['💳','Billing','Usage-based billing. Card, PayPal & bank.'],
  ['🔗','REST API','Full JSON & XML third-party integration.'],
  ['🌐','CDN','Cloudflare & Akamai for global low-latency delivery.'],
  ['📈','Analytics','Power BI & Tableau usage dashboards.'],
  ['🎫','24/7 Support','SLA-backed helpdesk & live assistance.'],
];

const INTEGRATIONS = [
  '🔑 Azure AD','🔑 Google Identity','📡 Nagios','📡 Zabbix',
  '💾 Veeam','💾 Commvault','📊 Power BI','📊 Tableau',
  '🌐 Cloudflare','🌐 Akamai','✉️ SendGrid','📱 Twilio',
  '💳 PayPal','💳 Stripe','🔗 REST API','📄 JSON/XML',
];

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="landing">
      {/* NAV */}
      <nav className="land-nav">
        <div className="land-logo">CSC<span>.</span>cloud</div>
        <div className="land-nav-links">
          <a href="#services">Services</a>
          <a href="#features">Features</a>
          <a href="#integrations">Integrations</a>
        </div>
        <div className="land-nav-right">
          <Button variant="outline" size="sm" onClick={() => navigate('/login')}>Sign In</Button>
          <Button size="sm" onClick={() => navigate('/register')}>Get Started</Button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <span className="hero-badge fade-up">☁️ IaaS · PaaS · SaaS Cloud Platform</span>
        <h1 className="hero-title fade-up-1">
          The <span className="text-sky">Cloud Platform</span><br />
          Built for <span className="text-teal">Every Scale</span>
        </h1>
        <p className="hero-sub fade-up-2">
          CSC delivers enterprise-grade infrastructure, platforms & software — on-demand from anywhere in the world.
        </p>
        <div className="hero-btns fade-up-3">
          <Button size="lg" onClick={() => navigate('/register')}>🚀 Start Free Trial</Button>
          <Button size="lg" variant="outline" onClick={() => navigate('/login')}>Sign In to Dashboard</Button>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        {[['99.9%','Uptime SLA'],['<200ms','Response Time'],['1 Gbps','Throughput / VM'],['<50ms','Latency']].map(([v,l]) => (
          <div key={l} className="stat-item">
            <div className="stat-val">{v}</div>
            <div className="stat-label">{l}</div>
          </div>
        ))}
      </div>

      {/* SERVICES */}
      <section id="services" className="land-section bg-surface">
        <div className="land-section-header">
          <div className="land-tag">What We Offer</div>
          <h2>Three Pillars of Cloud Power</h2>
          <p>From raw infrastructure to fully managed software — CSC covers the entire cloud spectrum.</p>
        </div>
        <div className="services-grid">
          {SERVICES.map(s => (
            <div key={s.tag} className="service-card">
              <div className="service-icon" style={{ background: s.color + '18' }}>{s.icon}</div>
              <span className="service-tag" style={{ background: s.color + '18', color: s.color, border: `1px solid ${s.color}33` }}>{s.tag}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.feats.map(f => <li key={f}><span style={{ color: s.color }}>✓</span> {f}</li>)}
              </ul>
              <button className="service-cta" style={{ '--c': s.color }} onClick={() => navigate('/register')}>
                Get Started →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="land-section">
        <div className="land-section-header">
          <div className="land-tag">Capabilities</div>
          <h2>Everything Built In</h2>
          <p>All functional requirements from our SRS shipped from day one.</p>
        </div>
        <div className="features-grid">
          {FEATURES.map(([ic, t, d]) => (
            <div key={t} className="feature-card">
              <div className="feature-icon">{ic}</div>
              <h4>{t}</h4>
              <p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PERFORMANCE */}
      <section className="land-section bg-surface">
        <div className="land-section-header">
          <div className="land-tag">SLA Targets</div>
          <h2>Numbers That Matter</h2>
        </div>
        <div className="perf-grid">
          {[['99.9%','Availability','Designed to minimise downtime.'],
            ['<200ms','Response Time','Average user request latency.'],
            ['1 Gbps','Throughput/VM','Network throughput per VM.'],
            ['<50ms','Round-Trip','Latency to end users.'],
            ['Auto','Scalability','Horizontal & vertical scaling.'],
            ['CDN','Caching','Intelligent cache + compression.'],
          ].map(([v,t,d]) => (
            <div key={t} className="perf-card">
              <div className="perf-val">{v}</div>
              <div className="perf-label">{t}</div>
              <div className="perf-desc">{d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section id="integrations" className="land-section">
        <div className="land-section-header">
          <div className="land-tag">Ecosystem</div>
          <h2>Integrates With Your Stack</h2>
        </div>
        <div className="integrations-row">
          {INTEGRATIONS.map(c => <div key={c} className="int-chip">{c}</div>)}
        </div>
      </section>

      {/* CTA */}
      <section className="land-cta">
        <h2>Ready to scale your cloud?</h2>
        <p>Join CSC Cloud — enterprise infrastructure, developer-friendly tools, all in one place.</p>
        <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap', marginTop:28 }}>
          <Button size="lg" onClick={() => navigate('/register')}>🚀 Start Free — No Credit Card</Button>
          <Button size="lg" variant="outline" onClick={() => navigate('/login')}>Sign In</Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="land-footer">
        <div>
          <div className="land-logo">CSC<span>.</span>cloud</div>
          <p>VNRVJIET, Hyderabad — CSE-(CyS,DS) & AI&DS · June 2026</p>
        </div>
        <div className="footer-links">
          <a href="#services">Services</a>
          <a href="#features">Features</a>
          <a href="#integrations">Integrations</a>
          <span onClick={() => navigate('/login')} style={{ cursor:'pointer' }}>Sign In</span>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
