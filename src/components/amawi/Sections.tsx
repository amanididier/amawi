import { useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Menu, X, Mail, Phone, MapPin, MessageCircle, Scan, Layers, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, Eyebrow, EMAIL, PHONE, TEL, WHATSAPP } from "./Reveal";
import { AstalaMockup, IkayiMockup } from "./Mockups";
import { ContactForm } from "./ContactForm";

const NAV = [["Company", "#about"], ["Products", "#products"], ["Approach", "#approach"]] as const;
const wrap = "page-wrap";
export function Logo() {
  return <a href="#top" className="brand" aria-label="Amawi home"><img src="/brand/amawi-logo-light-mode.png" alt="" width="690" height="434" className="logo-image logo-image-light" /><img src="/brand/amawi-logo-dark-mode.png" alt="" width="690" height="434" className="logo-image logo-image-dark" /><span>amawi</span></a>;
}
export function Nav() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><nav className={`${wrap} flex h-20 items-center justify-between`} aria-label="Main"><Logo /><div className="hidden items-center gap-8 md:flex">{NAV.map(([name, href]) => <a className="nav-link" key={href} href={href}>{name}</a>)}</div><Button asChild variant="outline" className="hidden rounded-sm md:inline-flex"><a href="#contact">Let’s talk <ArrowUpRight /></a></Button><Button variant="ghost" size="icon" className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button></nav>{open && <nav aria-label="Mobile" className="page-wrap mobile-nav">{[...NAV, ["Contact", "#contact"]].map(([name, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{name}</a>)}</nav>}</header>;
}
export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 90]);
  const rotate = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -8]);
  return <section id="top" className="hero-section"><div className={`${wrap} hero-inner`}>
    <Reveal className="hero-kicker"><Eyebrow>INDEPENDENT THINKING. REAL-WORLD TECHNOLOGY.</Eyebrow></Reveal>
    <motion.div className="hero-symbol" style={{ y, rotate }} aria-hidden="true"><img className="logo-image logo-image-light" src="/brand/amawi-logo-light-mode.png" width="690" height="434" alt="" fetchPriority="high" /><img className="logo-image logo-image-dark" src="/brand/amawi-logo-dark-mode.png" width="690" height="434" alt="" fetchPriority="high" /><span className="symbol-rule rule-left" /><span className="symbol-rule rule-right" /></motion.div>
    <Reveal delay={0.08}><h1 className="hero-title">Amawi<span className="text-muted-foreground">.</span></h1></Reveal>
    <Reveal delay={0.14}><p className="hero-statement">We build what’s next.</p><p className="hero-description">Imagined in Rwanda. Made for the world.</p></Reveal>
    <Reveal delay={0.2} className="hero-actions"><Button asChild className="rounded-sm"><a href="#products">Explore our products <ArrowUpRight /></a></Button><a href="#about" className="text-link">Meet Amawi <ArrowUpRight size={16} /></a></Reveal>
    <div className="hero-bottom"><span>KIGALI, RWANDA</span><a href="#about" aria-label="Scroll to company"><ArrowDown size={16} /></a><span>IMAGINATION → IMPACT</span></div>
  </div></section>;
}
export function About() {
  return <section id="about" className="section-shell"><div className={wrap}><Reveal><Eyebrow>01 / THE COMPANY</Eyebrow></Reveal><div className="section-heading-grid"><Reveal><h2>Small team.<br /><span className="text-muted-foreground">Limitless thinking.</span></h2></Reveal><Reveal delay={0.12}><p className="section-description">We’re a technology company in Kigali, turning bold ideas into thoughtful software. Built around people. Driven by possibility.</p><p className="small-note">REGISTERED IN RWANDA · RDB</p></Reveal></div><div className="principle-row">{[["01", "Question the ordinary."], ["02", "Make it meaningful."], ["03", "Build together."]].map(([n, title], i) => <Reveal key={n} delay={i * .08}><span className="text-xs text-muted-foreground">{n}</span><h3>{title}</h3><ArrowUpRight size={19} /></Reveal>)}</div></div></section>;
}
export function Philosophy() {
  return <section className="philosophy-section"><div className={wrap}><Reveal><Eyebrow>THE BELIEF BEHIND EVERYTHING</Eyebrow></Reveal><Reveal><h2>We believe in<br />the <span className="outline-word">unrealities.</span></h2></Reveal><Reveal><p>What doesn’t exist yet is where we begin.</p></Reveal><span className="philosophy-index" aria-hidden="true">↗</span></div></section>;
}
export function Products() {
  return <section id="products" className="section-shell"><div className={wrap}><Reveal><Eyebrow>02 / OUR PRODUCTS</Eyebrow></Reveal><div className="section-heading-grid"><Reveal><h2>Ideas, taking shape.</h2></Reveal><Reveal><p className="section-description">Two products. Real problems.<br />A different way forward.</p></Reveal></div><div className="product-grid">
    <Reveal><article className="product-item"><div className="product-stage"><AstalaMockup /></div><div className="product-info"><div><span className="product-category">LIVE COMMERCE</span><h3>Astala</h3></div><ArrowUpRight size={28} /></div><p>Discover products live. Connect with sellers. Shop with confidence.</p><span className="development-label">IN DEVELOPMENT</span></article></Reveal>
    <Reveal delay={.12}><article className="product-item"><div className="product-stage"><IkayiMockup /></div><div className="product-info"><div><span className="product-category">PERSONAL FINANCE</span><h3>Ikayi Yange</h3></div><ArrowUpRight size={28} /></div><p>Know what you owe. Know what you’re owed. Keep life in balance.</p><span className="development-label">IN DEVELOPMENT</span></article></Reveal>
  </div></div></section>;
}
export function Approach() {
  const steps = [[Scan, "Discover", "Listen closely. Find what matters."], [Layers, "Imagine", "Challenge assumptions. Shape a better way."], [Code2, "Build", "Design, engineer, refine. Make it real."]] as const;
  return <section id="approach" className="section-shell approach-section"><div className={wrap}><Reveal><Eyebrow>03 / THE APPROACH</Eyebrow></Reveal><Reveal><h2 className="mt-8">Less noise.<br /><span className="text-muted-foreground">More intention.</span></h2></Reveal><div className="approach-grid">{steps.map(([Icon, title, text], i) => <Reveal delay={i * .1} key={title}><div className="step-top"><Icon size={24} strokeWidth={1} /><span>0{i + 1}</span></div><h3>{title}</h3><p>{text}</p></Reveal>)}</div></div></section>;
}
export function Journey() {
  return <section className="journey-section"><div className={wrap}><Reveal><Eyebrow>THE JOURNEY</Eyebrow></Reveal><Reveal><h2>Just getting started.</h2></Reveal><Reveal><div className="journey-line"><span>Founded in Rwanda</span><span>Building Astala & Ikayi Yange</span><span>Open to collaboration <ArrowUpRight size={16} /></span></div></Reveal></div></section>;
}
export function Contact() {
  const info = [[Mail, EMAIL, `mailto:${EMAIL}`], [Phone, PHONE, TEL], [MessageCircle, "WhatsApp", WHATSAPP]] as const;
  return <section id="contact" className="section-shell contact-section"><div className={wrap}><Reveal><Eyebrow>04 / WHAT’S NEXT?</Eyebrow></Reveal><div className="contact-grid"><div><Reveal><h2>Great things<br />start with<br /><span className="text-muted-foreground">a conversation.</span></h2></Reveal><Reveal delay={.1}><p className="mt-6 text-muted-foreground">An idea. A partnership. A new possibility.</p><div className="contact-links">{info.map(([Icon, text, href]) => <a key={href} href={href} target={href.startsWith("https") ? "_blank" : undefined} rel="noreferrer"><Icon size={16} /><span>{text}</span><ArrowUpRight size={14} /></a>)}<p><MapPin size={16} />Gikondo, Kigali, Rwanda</p></div></Reveal></div><Reveal delay={.12}><ContactForm /></Reveal></div></div></section>;
}
export function Footer() {
  return <footer className="site-footer"><div className={`${wrap} footer-top`}><Logo /><p>We believe in the unrealities.</p><a href="#top" className="text-link">Back to top <ArrowUpRight size={16} /></a></div><div className={`${wrap} footer-bottom`}><span>© 2026 Amawi</span><span>IMAGINED IN RWANDA.</span></div></footer>;
}
