import { useEffect, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X, Mail, Phone, MapPin, MessageCircle, Scan, Layers, Code2, Plus, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, EMAIL, EMAIL_CC, PHONE, TEL, WHATSAPP } from "./Reveal";
import { AstalaMockup, IkayiMockup } from "./Mockups";

const NAV = [["Company", "#about"], ["Products", "#products"], ["Contact us", "#contact"]] as const;
const wrap = "page-wrap";
export function Logo() {
  return <a href="/" className="brand" aria-label="Amawi home"><img src="/brand/amawi-logo-light-mode.png" alt="" width="690" height="434" className="logo-image logo-image-light" /><img src="/brand/amawi-logo-dark-mode.png" alt="" width="690" height="434" className="logo-image logo-image-dark" /><span>amawi</span></a>;
}
export function Nav() {
  const [open, setOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [language, setLanguage] = useState<"en" | "rw">("en");
  const navigate = useNavigate();
  useEffect(() => { try { setLanguage(localStorage.getItem("amawi-language") === "rw" ? "rw" : "en"); } catch { /* Storage is optional. */ } }, []);
  useEffect(() => {
    const updateHeader = () => setPastHero(window.scrollY >= window.innerHeight - 80);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("resize", updateHeader);
    return () => { window.removeEventListener("scroll", updateHeader); window.removeEventListener("resize", updateHeader); };
  }, []);
  const openAmaPay = () => { setOpen(false); setLanguageOpen(true); };
  const payNowLabel = <span className="amapay-label-window" aria-label={language === "en" ? "Pay Now" : "Kwishyura"}><span className={`amapay-label-track ${language === "rw" ? "is-kinyarwanda" : ""}`}><span>Pay Now</span><span>Kwishyura</span><span>Pay Now</span><span>Kwishyura</span></span></span>;
  const continueToAmaPay = () => {
    try { localStorage.setItem("amawi-language", language); } catch { /* Storage is optional. */ }
    setLanguageOpen(false);
    navigate({ to: "/ama-pay", search: { lang: language } });
  };
  return <>
    <header className={`site-header ${pastHero ? "is-below-hero" : "is-over-hero"}`}>
      <nav className={`${wrap} flex h-20 items-center justify-between`} aria-label="Main">
        <Logo />
        <div className="hidden items-center gap-8 md:flex">{NAV.map(([name, href]) => <a className="nav-link" key={href} href={href}>{name}</a>)}</div>
        <button type="button" className="amapay-nav-button hidden md:inline-flex" onClick={openAmaPay}>{payNowLabel}</button>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </nav>
      {open && <nav aria-label="Mobile" className="page-wrap mobile-nav">{NAV.map(([name, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{name}</a>)}<button type="button" className="amapay-nav-button" onClick={openAmaPay}>{payNowLabel}</button></nav>}
    </header>
    {languageOpen && <div className="amapay-language-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setLanguageOpen(false); }}>
      <section className="amapay-language-dialog" role="dialog" aria-modal="true" aria-labelledby="amapay-language-title">
        <button type="button" className="amapay-dialog-close" aria-label="Close language selection" onClick={() => setLanguageOpen(false)}><X size={18} /></button>
        <span className="amapay-dialog-mark">A</span>
        <h2 id="amapay-language-title">{language === "en" ? "Choose your language." : "Hitamo ururimi."}</h2>
        <p className="amapay-dialog-description">{language === "en" ? "Select the language you’d like to use for your payment experience." : "Hitamo ururimi wifuza gukoresha mu gihe wishyura."}</p>
        <div className="amapay-language-toggle" role="group" aria-label="Choose language">
          <button type="button" className={language === "en" ? "is-active" : ""} aria-pressed={language === "en"} onClick={() => setLanguage("en")}><span>EN</span><span>English</span></button>
          <button type="button" className={language === "rw" ? "is-active" : ""} aria-pressed={language === "rw"} onClick={() => setLanguage("rw")}><span>RW</span><span>Ikinyarwanda</span></button>
        </div>
        <button type="button" className="amapay-continue-button" onClick={continueToAmaPay}>{language === "en" ? "Continue" : "Komeza"}</button>
      </section>
    </div>}
  </>;
}
export function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="page-wrap hero-inner">
        <Reveal>
          <h1 className="hero-title" aria-label="Amawi"><span className="hero-word">Amawi</span><span className="hero-period" aria-hidden="true" /></h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="hero-statement">We bring your dreams to Earth.</p>
        </Reveal>
      </div>
    </section>
  );
}
export function About() {
  return <section id="about" className="section-shell about-section"><div className={wrap}><div className="section-heading-grid"><Reveal><h2>Our Purpose &amp;<br />Company Vision</h2></Reveal><Reveal delay={0.12}><p className="section-description">We’re a technology company in Kigali, turning bold ideas into thoughtful software. Built around people. Driven by possibility.</p><p className="small-note">REGISTERED IN RWANDA · RDB</p></Reveal></div><div className="principle-row">{[["01", "Question the ordinary."], ["02", "Create the solution."], ["03", "Build together."]].map(([n, title], i) => <Reveal key={n} delay={i * .08}><span className="text-xs text-muted-foreground">{n}</span><h3>{title}</h3></Reveal>)}</div></div></section>;
}
export function Philosophy() {
  return (
    <>
      <section id="belief" className="philosophy-section philosophy-belief-section">
        <div className={`${wrap} philosophy-layout`}>
          <div className="philosophy-copy">
            <Reveal y={18} duration={0.55}>
              <h2>
                <span className="manifesto-intro">We believe in <span className="unreality-the">the</span></span>
                <span className="outline-word unreality-word"><span className="unreality-letters" aria-label="unrealities">{["u","n","r","e","a","l","i","t","i","e","s"].map((letter, index) => <span className="voxel-letter" key={index}>{letter}</span>)}</span><span className="unreality-period">.</span></span>
              </h2>
            </Reveal>
          </div>
          <Reveal y={14} duration={0.6} className="philosophy-portrait boy-portrait">
            <img src="/boy-asset.png" decoding="async" loading="lazy" alt="A young man representing imagination and unrealised possibilities" />
          </Reveal>
        </div>
      </section>
      <section className="philosophy-section philosophy-dreams-section">
        <div className={`${wrap} philosophy-layout`}>
          <div className="philosophy-copy">
            <Reveal y={18} duration={0.55}>
              <h2>
                <span className="outline-word manifesto-transition">&amp;</span>
                <span className="manifesto-second-line"><span className="manifesto-in">in</span><span className="dream-your">your</span></span>
                <span className="dream-word"><span className="dreams-word">dreams.</span></span>
              </h2>
            </Reveal>
          </div>
          <Reveal y={14} duration={0.6} className="philosophy-portrait dream-portrait">
            <img src="/girl-asset.png" decoding="async" loading="lazy" alt="A young woman representing dreams and possibility" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
export function Products() {
  return <section id="products" className="section-shell products-section"><div className={wrap}>
    <Reveal><h2 className="products-heading">Our products</h2></Reveal>
    <div className="product-grid">
      <Reveal><article className="product-item product-feature-card"><div className="product-stage ikayi-stage"><img className="product-image" src="/ikayi-asset.png" alt="Ikayi Yange product preview" loading="lazy" decoding="async" /></div><div className="product-info"><div><h3>Ikayi Yange</h3></div></div><p>A simple way to keep track of your money, payments and what you owe.</p><a className="product-visit-link" href="https://ikayi-yange.vercel.app/" target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={16} /></a></article></Reveal>
      <Reveal delay={.12}><article className="product-item product-feature-card"><div className="product-stage amamara-stage"><span className="amamara-artwork-headline">Be seen everywhere.</span><img className="product-image" src="/amamara-asset.png" alt="Amamara marketing product preview" loading="lazy" decoding="async" /></div><div className="product-info"><div><h3>Amamara</h3></div></div><p>Make adverts that attract customers and stay on top of what people say about your business.</p><a className="product-visit-link" href="https://amamara.vercel.app/" target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={16} /></a></article></Reveal>
    </div>
  </div></section>;
}
export function Approach() {
  const steps = [[Scan, "Discover", "Listen closely. Find what matters."], [Layers, "Imagine", "Challenge assumptions. Shape a better way."], [Code2, "Build", "Design, engineer, refine. Make it real."]] as const;
  return <section id="approach" className="section-shell approach-section"><div className={wrap}><Reveal><h2 className="mt-8">Less noise.<br /><span className="text-muted-foreground">More intention.</span></h2></Reveal><div className="approach-grid">{steps.map(([Icon, title, text], i) => <Reveal delay={i * .1} key={title}><div className="step-top"><Icon size={24} strokeWidth={1} /><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></Reveal>)}</div></div></section>;
}
export function Journey() {
  return <section className="journey-section"><div className={wrap}><Reveal><h2>Just getting started.</h2></Reveal><Reveal><div className="journey-line"><span>Founded in Rwanda</span><span>Building Astala & Ikayi Yange</span><span>Open to collaboration <ArrowUpRight size={16} /></span></div></Reveal></div></section>;
}
export function Contact() {
  const info = [[Mail, EMAIL, `mailto:${EMAIL}?cc=${EMAIL_CC}`], [Phone, PHONE, TEL], [MessageCircle, "WhatsApp", WHATSAPP]] as const;
  return <section id="contact" className="section-shell contact-section"><div className={wrap}>
    <div className="contact-card">
      <div className="contact-card-image"><img src="/contact-asset.png" alt="Amawi contact" loading="lazy" decoding="async" /></div>
      <div className="contact-card-content">
        <Reveal><h2>Great things<br />start with<br /><span className="text-muted-foreground">a conversation.</span></h2></Reveal>
        <Reveal delay={.1}>
          <div className="contact-links">{info.map(([Icon, text, href]) => <a key={href} href={href} target={href.startsWith("https") ? "_blank" : undefined} rel="noreferrer"><Icon size={16} /><span>{text}</span><ArrowUpRight size={14} /></a>)}<p><MapPin size={16} />Gikondo, Kigali, Rwanda</p></div>
        </Reveal>
      </div>
    </div>
  </div></section>;
}
const FAQS = [
  ["What does Amawi do?", "Amawi is a technology company in Kigali, Rwanda. We design and build thoughtful digital products that solve real-world problems."],
  ["What are we building?", "Our current products include Ikayi Yange, a simple way to track the amount of those who owe you (debtors) and those you owe (creditors), and Amamara, a tool to help businesses create adverts and understand customer feedback."],
  ["Can I work with Amawi?", "Absolutely. Tell us about your idea, business or project through our contact section. We’ll get back to you and explore how we can build something meaningful together."]
] as const;

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return <section className="faq-section" id="faq" aria-labelledby="faq-title">
    <div className={`${wrap} faq-inner`}>
      <Reveal><p className="faq-kicker">A FEW THINGS YOU MIGHT WONDER</p><h2 id="faq-title" className="faq-title">FAQ</h2></Reveal>
      <div className="faq-list">
        {FAQS.map(([question, answer], index) => {
          const isOpen = openIndex === index;
          return <Reveal key={question} delay={index * .06}>
            <div className={`faq-item ${isOpen ? "is-open" : ""}`}>
              <button type="button" className="faq-question" aria-expanded={isOpen} aria-controls={`faq-answer-${index}`} onClick={() => setOpenIndex(isOpen ? null : index)}>
                <span className="faq-number">0{index + 1}</span><span className="faq-question-text">{question}</span><Plus className="faq-toggle" size={21} strokeWidth={1.5} />
              </button>
              <div className="faq-answer-wrap" id={`faq-answer-${index}`} aria-hidden={!isOpen}>
                <div className="faq-answer-clip"><p>{answer}</p></div>
              </div>
            </div>
          </Reveal>;
        })}
      </div>
    </div>
  </section>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className={`${wrap} footer-main`}>
      <div className="footer-brand-column"><Logo /><p>We bring your dreams to Earth.</p></div>
      <div className="footer-link-column"><h3>Explore</h3><a href="#contact">Contact us</a><a href="#about">Who we are</a><a href="#products">Our products</a><a href="#faq">FAQs</a></div>
      <div className="footer-link-column"><h3>Legal</h3><a href="/legal#privacy">Privacy</a><a href="/legal#terms">Terms of service</a></div>
      <div className="footer-social-column"><h3>Find us</h3><div className="footer-social-icons" aria-label="Social media">
        <a href="https://www.instagram.com/ama86366/" target="_blank" rel="noreferrer" aria-label="Visit Amawi on Instagram"><Instagram size={19} strokeWidth={1.6} /></a>
        <a href={`mailto:${EMAIL}`} aria-label="Email Amawi"><Mail size={19} strokeWidth={1.6} /></a>
        <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Message Amawi on WhatsApp"><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.26-1.64a11.9 11.9 0 0 0 5.76 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.42ZM12.08 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9a9.83 9.83 0 0 1 7 2.9 9.83 9.83 0 0 1 2.9 7c0 5.46-4.45 9.9-9.91 9.9Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.08 4.5.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/></svg></a>
        <a href="https://x.com/amaniIdidier" target="_blank" rel="noreferrer" aria-label="Visit Amawi on X"><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18.901 1.153h3.68L14.54 10.27 24 22.847h-7.406l-5.8-7.584-6.63 7.584H.48l8.6-9.84L0 1.153h7.594l5.243 6.932zm-1.29 19.48h2.039L6.486 3.25H4.298z" /></svg></a>
      </div><p className="footer-location"><MapPin size={15} /><span>Gikondo, Kigali, Rwanda</span></p></div>
    </div>
    <div className={`${wrap} footer-bottom`}><span>© 2026 Amawi. All rights reserved.</span></div>
  </footer>;
}
