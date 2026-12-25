import React from "react";
import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Check, Database, FileText,
  Workflow, Headset, ShieldCheck, Target, Eye, Menu, X, Sun, Moon,
  Sparkles, Layers3, MoveUpRight
} from "lucide-react";
import ThreeAccent from "./components/ThreeAccent.jsx";
import ContactForm from "./components/ContactForm.jsx";
import CareersForm from "./components/CareersForm.jsx";
import { company, services, leaders, contact } from "./content.js";

const iconMap = { database: Database, workflow: Workflow, files: FileText, headset: Headset };

function Brand({ dark }) {
  // EDIT HERE: Update these paths if you replace either supplied logo.
  return (
    <a className="brand" href="/" aria-label="Veridex Global Solutions home">
      <img src={dark ? "/images/veridex-logo-dark.webp" : "/images/veridex-logo-light.webp"} alt="Veridex Global Solutions logo" />
    </a>
  );
}

function Header({ dark, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [["About", "/#about"], ["Services", "/#services"], ["Our approach", "/#approach"], ["Leadership", "/#leadership"], ["Careers", "/careers"]];
  return (
    <header className="site-header">
      <div className="site-contact-strip"><div className="contact-strip-inner"><a href={`mailto:${contact.email}`}>{contact.email}</a><a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a><span>{contact.address}</span></div></div>
      <div className="nav-shell">
        <Brand dark={dark} />
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-contact" href="/contact" onClick={() => setMenuOpen(false)}>Contact us <ArrowUpRight size={15} /></a>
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

  const page = window.location.pathname.replace(/\/$/, "") || "/";
  if (page === "/contact" || page === "/careers") {
    const careers = page === "/careers";
    return <div className="app-shell"><Header dark={dark} toggleTheme={() => setDark((value) => !value)} />
      <main className="standalone-page">
        <section className={`standalone-hero ${careers ? "careers-hero" : "contact-page-hero"}`}>
          <div className="container standalone-hero-inner"><span className="eyebrow">{careers ? "Build your future with us" : "We’re here to help"}</span>
            <h1>{careers ? <>Careers at<br /><em>Veridex.</em></> : <>Let’s start a<br /><em>conversation.</em></>}</h1>
            <p>{careers ? "Join a detail-focused team supporting businesses with reliable data and back-office services." : "Tell us what your business needs. Our team will be glad to hear from you."}</p>
          </div>
        </section>
        {careers ? <section className="standalone-content careers-content"><div className="container standalone-grid">
          <aside className="standalone-aside"><span className="eyebrow">Opportunity</span><h2>Accuracy starts<br />with people.</h2><p>We welcome applicants who take pride in careful, consistent work and clear communication.</p>
            <div className="requirements"><h3>Minimum requirements</h3><ul><li>12th pass</li><li>Typing speed of at least 30 words per minute</li><li>Typing accuracy of at least 85%</li></ul></div>
          </aside><div className="contact-form-wrap career-form-wrap"><CareersForm /></div>
        </div></section> : <section className="standalone-content contact-page-content"><div className="container standalone-grid">
          <aside className="standalone-aside"><span className="eyebrow">Contact details</span><h2>Good work begins<br />with a conversation.</h2><p>Reach the Veridex Global Solutions team directly or send us a message using the form.</p>
            <div className="contact-detail-list"><a href={`mailto:${contact.email}`}><small>Email</small>{contact.email}</a><a href={`tel:${contact.phone.replace(/\s/g, "")}`}><small>Phone</small>{contact.phone}</a><div><small>Address</small>{contact.address}</div></div>
          </aside><div className="contact-form-wrap"><ContactForm /></div>
        </div></section>}
      </main><footer className="site-footer"><div className="container footer-main"><div className="footer-brand"><Brand dark /><p>Precision in Every Detail.</p></div><div className="footer-nav"><a href="/#about">About</a><a href="/#services">Services</a><a href="/#leadership">Leadership</a><a href="/contact">Contact</a><a href="/careers">Careers</a></div><a className="back-top" href="/">Home <ArrowUpRight size={16} /></a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</span><span>{company.strapline}</span></div></footer>
    </div>;
  }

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

      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand"><Brand dark={true} /><p>Precision in Every Detail.</p></div>
          <div className="footer-nav"><a href="#about">About</a><a href="#services">Services</a><a href="#approach">Our approach</a><a href="#leadership">Leadership</a><a href="/contact">Contact</a><a href="/careers">Careers</a></div>
          <a className="back-top" href="#home">Back to top <ArrowUpRight size={16} /></a>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} {company.legalName}. All rights reserved.</span><span>{company.strapline}</span></div>
      </footer>
    </div>
  );
}
