import React from "react";
import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Database, FileText,
  Workflow, Headset, ShieldCheck, Target, Eye, Menu, X, Sun, Moon,
  Sparkles, Layers3, MoveUpRight
} from "lucide-react";
import ThreeAccent from "./components/ThreeAccent.jsx";
import ContactForm from "./components/ContactForm.jsx";
import { company, services, leaders, contact } from "./content.js";

const iconMap = { database: Database, workflow: Workflow, files: FileText, headset: Headset };

function Brand({ dark }) {
  // EDIT HERE: Update these paths if you replace either supplied logo.
  return (
    <a className="brand" href="#home" aria-label="Veridex Global Solutions home">
      <img src={dark ? "/images/veridex-logo-dark.webp" : "/images/veridex-logo-light.webp"} alt="Veridex Global Solutions logo" />
    </a>
  );
}

function Header({ dark, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [["About", "#about"], ["Services", "#services"], ["Our approach", "#approach"], ["Leadership", "#leadership"]];
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Brand dark={dark} />
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${dark ? "light" : "dark"} mode`} title={`Switch to ${dark ? "light" : "dark"} mode`}>
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function SectionHeading({ eyebrow, title, text, align = "left" }) {
  return <div className={`section-heading ${align === "center" ? "center" : ""}`}>
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

export default function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("veridex-theme");
    return saved ? saved === "dark" : false;
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("veridex-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <Header dark={dark} toggleTheme={() => setDark((value) => !value)} />

      <main>
        <section className="hero" id="home">
          <div className="hero-gridline" aria-hidden="true" />
          <ThreeAccent dark={dark} />
          <div className="container hero-inner">
            <div className="hero-copy reveal">
              <div className="hero-kicker"><span className="kicker-dot" /> {company.industry}</div>
              <h1>Precision in<br /><span>every detail.</span></h1>
              <p className="hero-lede">Reliable data management and business support, built around the details that move your business forward.</p>
              <div className="hero-buttons">
                <a className="button button-primary" href="#services">Explore our services <ArrowUpRight size={17} /></a>
                <a className="text-link" href="#about">Discover Veridex <ArrowRight size={16} /></a>
              </div>
              <div className="hero-proof">
                <span className="proof-line" />
                <span>Accuracy</span><i /> <span>Confidentiality</span><i /> <span>Consistency</span>
              </div>
            </div>
            <div className="hero-visual reveal delay-2">
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="data-card main-data-card">
                <div className="data-card-top"><span className="live-indicator" /> PROCESS OVERVIEW <span className="card-menu">•••</span></div>
                <div className="data-card-title">Information,<br />in good order.</div>
                <div className="data-lines">
                  <div><span className="line-icon"><Database size={16} /></span><span className="line-copy"><b>Data capture</b><small>Structured input</small></span><Check size={17} className="line-check" /></div>
                  <div><span className="line-icon"><Layers3 size={16} /></span><span className="line-copy"><b>Data processing</b><small>Clean & organise</small></span><Check size={17} className="line-check" /></div>
                  <div><span className="line-icon"><ShieldCheck size={16} /></span><span className="line-copy"><b>Quality review</b><small>Detail-oriented checks</small></span><Check size={17} className="line-check" /></div>
                </div>
                <div className="data-card-foot"><span>VERIDEX STANDARD</span><span>01 — 03</span></div>
              </div>
              <div className="floating-note"><span className="note-mark"><Check size={16} /></span><span><b>Details matter.</b><small>Every record, every time.</small></span></div>
              <div className="visual-caption">PROCESS <span>·</span> MANAGE <span>·</span> GROW</div>
            </div>
          </div>
          <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown size={15} /></a>
        </section>

        <section className="intro-strip">
          <div className="container intro-strip-inner">
            <p>Better information.<br /><strong>Clearer operations.</strong></p>
            <div className="strip-points">
              <span><Check size={15} /> Structured workflows</span>
              <span><Check size={15} /> Careful handling</span>
              <span><Check size={15} /> Dependable delivery</span>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-layout">
            <div className="about-visual reveal">
              <div className="about-image-frame">
                <div className="about-blue-block"><span>V.</span><small>PROCESS<br />WITH PURPOSE</small></div>
                <div className="about-stamp"><Sparkles size={18} /><span>Clarity in<br />every process</span></div>
              </div>
              <div className="about-index"><span>01 / 04</span><span>WHO WE ARE</span></div>
            </div>
            <div className="about-copy reveal delay-1">
              <SectionHeading eyebrow="Who we are" title={<>Building clarity<br />through better data.</>} />
              {company.about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              <div className="pill-list"><span>Data entry</span><span>Data processing</span><span>Document support</span><span>Quality focus</span></div>
              <a className="inline-link" href="#approach">How we work <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="services-head reveal">
              <SectionHeading eyebrow="What we do" title={<>Focused services for<br />information management.</>} text="Practical process support designed to help businesses keep information organised and workflows moving." />
              <div className="service-count"><strong>04</strong><span>CORE SERVICE<br />AREAS</span></div>
            </div>
            <div className="services-grid">
              {services.map((service, index) => {
                const Icon = iconMap[service.icon] || Database;
                return <article className={`service-card reveal delay-${index % 3}`} key={service.number}>
                  <div className="service-card-top"><span>{service.number}</span><span className="service-icon"><Icon size={21} strokeWidth={1.7} /></span></div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>{service.items.map((item) => <li key={item}><span className="tiny-check"><Check size={11} /></span>{item}</li>)}</ul>
                  <div className="card-bottom"><span>VERIDEX / {service.number}</span><ArrowUpRight size={17} /></div>
                </article>;
              })}
            </div>
          </div>
        </section>

        <section className="section approach-section" id="approach">
          <div className="container">
            <div className="approach-top reveal">
              <SectionHeading eyebrow="Our approach" title={<>A clear process.<br /><em>From start to finish.</em></>} text="We value transparent communication, defined instructions and consistent execution." />
              <div className="approach-aside"><span className="aside-number">03</span><p>Thoughtful steps.<br />Dependable outcomes.</p></div>
            </div>
            <div className="steps">
              {[
                ["01", "Understand", "We begin by understanding the task, data format, scope and expected deliverables.", Target],
                ["02", "Process", "We follow an organised workflow to handle the assigned data systematically.", Workflow],
                ["03", "Review & deliver", "We review work against the agreed requirements and deliver within the planned schedule.", ShieldCheck]
              ].map(([number, title, description, Icon], index) => <div className={`step reveal delay-${index}`} key={number}>
                <div className="step-top"><span>{number}</span><Icon size={21} /></div>
                <h3>{title}</h3><p>{description}</p>
                <div className="step-rule"><span /></div>
              </div>)}
            </div>
          </div>
        </section>

        <section className="purpose-section">
          <div className="container purpose-grid">
            <article className="purpose-card reveal">
              <div className="purpose-icon"><Eye size={20} /></div>
              <span className="eyebrow">Our vision</span>
              <h2>Trusted support.<br /><em>Worldwide impact.</em></h2>
              <p>{company.vision}</p>
              <span className="purpose-number">V / 01</span>
            </article>
            <article className="purpose-card mission-card reveal delay-1">
              <div className="purpose-icon"><Target size={20} /></div>
              <span className="eyebrow">Our mission</span>
              <h2>Make business<br /><em>work clearer.</em></h2>
              <p>{company.mission}</p>
              <span className="purpose-number">M / 02</span>
            </article>
          </div>
        </section>

        <section className="section leadership-section" id="leadership">
          <div className="container">
            <div className="leadership-head reveal">
              <SectionHeading eyebrow="Leadership" title={<>The people behind<br />Veridex.</>} text="Our company is led by its owners, with a shared focus on building a dependable and process-driven organisation." />
              <span className="leadership-note">PERSONAL COMMITMENT<br />PROFESSIONAL DELIVERY</span>
            </div>
            <div className="leaders-grid">
              {leaders.map((leader, index) => <article className={`leader-card reveal delay-${index}`} key={leader.name}>
                <div className="leader-image"><img src={leader.image} alt={leader.alt} loading="lazy" /><span className="leader-index">0{index + 1}</span></div>
                <div className="leader-info"><div><h3>{leader.name}</h3><p>{leader.role}</p></div><span className="leader-arrow"><MoveUpRight size={18} /></span></div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-layout">
            <div className="contact-copy reveal">
              <span className="eyebrow">Let's work together</span>
              <h2>Have a process<br />to <em>move forward?</em></h2>
              <p>Tell us how we can support your data entry, data processing or business support requirements. We would be pleased to understand your needs.</p>
              <div className="contact-assurance"><span><ShieldCheck size={18} /></span><div><b>Handled with care.</b><small>Your enquiry is shared with the Veridex team.</small></div></div>
              {(contact.email || contact.phone || contact.address) && <div className="verified-contact">
                {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
                {contact.phone && <a href={`tel:${contact.phone}`}>{contact.phone}</a>}
                {contact.address && <span>{contact.address}</span>}
              </div>}
            </div>
            <div className="contact-form-wrap reveal delay-1">
              <div className="form-heading"><span>START A CONVERSATION</span><span className="form-dot" /></div>
              <h3>Send an enquiry</h3>
              <p>Share your contact details and our team can get in touch.</p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand"><Brand dark={true} /><p>Precision in Every Detail.</p></div>
          <div className="footer-nav"><a href="#about">About</a><a href="#services">Services</a><a href="#approach">Our approach</a><a href="#leadership">Leadership</a><a href="#contact">Contact</a></div>
          <a className="back-top" href="#home">Back to top <ArrowUpRight size={16} /></a>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</span><span>{company.strapline}</span></div>
      </footer>
    </div>
  );
}
