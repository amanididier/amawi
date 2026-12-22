import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight, Menu, X, Mail, Phone, MapPin, MessageCircle, Scan, Layers, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal, EMAIL, PHONE, TEL, WHATSAPP } from "./Reveal";
import { AstalaMockup, IkayiMockup } from "./Mockups";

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
  return <section id="about" className="section-shell about-section"><div className={wrap}><div className="section-heading-grid"><Reveal><h2>Our Purpose &amp;<br />Company Vision</h2></Reveal><Reveal delay={0.12}><p className="section-description">We’re a technology company in Kigali, turning bold ideas into thoughtful software. Built around people. Driven by possibility.</p><p className="small-note">REGISTERED IN RWANDA · RDB</p></Reveal></div><div className="principle-row">{[["01", "Question the ordinary."], ["02", "Make it meaningful."], ["03", "Build together."]].map(([n, title], i) => <Reveal key={n} delay={i * .08}><span className="text-xs text-muted-foreground">{n}</span><h3>{title}</h3></Reveal>)}</div></div></section>;
}
export function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  const [showTransition, setShowTransition] = useState(false);
  const [showDreams, setShowDreams] = useState(false);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setShowTransition(progress >= 0.42);
    setShowDreams(progress >= 0.72);
  });

  return (
    <section ref={sectionRef} className="philosophy-section philosophy-scroll-section">
      <div className="philosophy-sticky">
        <div className={`${wrap} philosophy-layout`}>
          <div className="philosophy-copy">
            <Reveal y={18} duration={0.38}>
              <h2>
                <motion.span className="manifesto-intro" animate={{ opacity: showTransition ? 0 : 1, y: showTransition ? -14 : 0 }} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}>We believe in</motion.span>
                <span className="manifesto-stage">
                  <motion.span className="outline-word unreality-word" animate={{ opacity: showTransition ? 0 : 1, y: showTransition ? -12 : 0, scale: showTransition ? 0.96 : 1 }} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }} aria-hidden={showTransition}>the unrealities.</motion.span>
                </span>
                {showTransition && <motion.span className="outline-word manifesto-transition" initial={{ opacity: 0, scale: 0.72, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}>&amp;</motion.span>}
                {showTransition && <motion.span className="manifesto-in" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>in</motion.span>}
                {showDreams && <motion.span className="outline-word dream-word" initial={{ opacity: 0, y: 22, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }} aria-label="your dreams.">your dreams.</motion.span>}
              </h2>
            </Reveal>
          </div>
          <motion.div className={`philosophy-portrait ${showDreams ? "dream-portrait" : "boy-portrait"}`} key={showDreams ? "girl" : "boy"} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.32, ease: "easeOut" }}>
            <img src={showDreams ? "/girl-asset.png" : "/boy-asset.png"} decoding="async" loading="lazy" alt={showDreams ? "A young woman representing dreams and possibility" : "A young man representing imagination and unrealised possibilities"} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
export function Products() {
  return <section id="products" className="section-shell products-section"><div className={wrap}>
    <Reveal><h2 className="products-heading">Our products</h2></Reveal>
    <div className="product-grid">
      <Reveal><article className="product-item product-feature-card"><div className="product-stage ikayi-stage"><img className="product-image" src="/ikayi-asset.png" alt="Ikayi Yange product preview" loading="lazy" decoding="async" /></div><div className="product-info"><div><h3>Ikayi Yange</h3></div></div><p>A simple way to keep track of your money, payments and what you owe.</p></article></Reveal>
      <Reveal delay={.12}><article className="product-item product-feature-card"><div className="product-stage amamara-stage"><span className="amamara-artwork-headline">Be seen everywhere.</span><img className="product-image" src="/amamara-asset.png" alt="Amamara marketing product preview" loading="lazy" decoding="async" /></div><div className="product-info"><div><h3>Amamara</h3></div></div><p>Make adverts that attract customers and stay on top of what people say about your business.</p></article></Reveal>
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
  const info = [[Mail, EMAIL, `mailto:${EMAIL}`], [Phone, PHONE, TEL], [MessageCircle, "WhatsApp", WHATSAPP]] as const;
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
export function Footer() {
  return <footer className="site-footer"><div className={`${wrap} footer-top`}><Logo /><p>We believe in the unrealities.</p><a href="#top" className="text-link">Back to top <ArrowUpRight size={16} /></a></div><div className={`${wrap} footer-bottom`}><span>© 2026 Amawi</span><span>IMAGINED IN RWANDA.</span></div></footer>;
}
