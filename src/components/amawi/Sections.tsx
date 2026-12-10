import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUp, Mail, Phone, MapPin, BadgeCheck, MessageCircle, Compass, Lightbulb, Hammer, Sparkles } from "lucide-react";
import hills from "@/assets/rwanda-hills.jpg";
import kigali from "@/assets/kigali-city.jpg";
import { Reveal, Eyebrow, EMAIL, PHONE, TEL, WHATSAPP } from "./Reveal";
import { AstalaMockup, IkayiMockup } from "./Mockups";
import { ContactForm } from "./ContactForm";

const NAV = [["About", "#about"], ["Our products", "#products"], ["Our approach", "#approach"], ["Contact", "#contact"]] as const;
const wrap = "mx-auto w-full max-w-7xl px-5 sm:px-8";

export function Logo({ light }: { light?: boolean }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 font-serif text-3xl ${light ? "text-deep-foreground" : "text-foreground"}`}>
      <span className="relative h-6 w-6 rounded-full bg-sun"><span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-deep" /></span>
      Amawi
    </a>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "border-b border-border bg-background/90 backdrop-blur-md" : "border-b border-transparent"}`}>
      <nav className={`${wrap} flex h-18 items-center justify-between py-4`} aria-label="Main">
        <Logo />
        <div className="hidden items-center gap-9 md:flex">
          {NAV.map(([l, h]) => <a key={h} href={h} className="text-sm font-medium text-foreground/75 transition hover:text-primary">{l}</a>)}
          <a href="#contact" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-deep">Let's talk ↗</a>
        </div>
        <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <div className={`${wrap} flex flex-col gap-1 py-4`}>
            {NAV.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-lg py-3 font-serif text-2xl">{l}</a>)}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground">Let's talk ↗</a>
          </div>
        </div>
      )}
    </header>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 120]);
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      <div className={`${wrap} relative z-10`}>
        <Reveal><Eyebrow>RWANDAN TECHNOLOGY COMPANY · KIGALI</Eyebrow></Reveal>
        <Reveal delay={0.1}>
          <h1 className="mt-6 max-w-5xl font-serif text-[clamp(2.9rem,8vw,7.25rem)] leading-[0.95] tracking-tight">
            Some things <span className="italic text-primary">don't exist.</span><br />
            Until someone <span className="relative inline-block italic">imagines<span className="absolute inset-x-0 bottom-[0.08em] -z-10 h-[0.28em] bg-sun" /></span> them.
          </h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">We are Amawi. We imagine, design and build innovative software products that turn unconventional ideas into meaningful experiences.</p>
        </Reveal>
        <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-3">
          <a href="#products" className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition hover:bg-deep">Explore what we're building</a>
          <a href={`mailto:${EMAIL}`} className="rounded-full border border-border px-7 py-3.5 text-sm font-semibold transition hover:border-foreground">Talk to our team ↗</a>
        </Reveal>
      </div>
      <div className={`${wrap} relative mt-16 sm:mt-20`}>
        <div className="relative h-[52vh] min-h-[340px] overflow-hidden rounded-[2rem] sm:h-[68vh]">
          <motion.img style={{ y }} src={hills} alt="Mist rising over Rwanda's green rolling hills at sunrise" width={1920} height={1088} className="absolute inset-0 h-[115%] w-full -translate-y-[8%] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-deep/50 via-transparent to-transparent" />
          <svg className="absolute -right-24 -top-24 h-96 w-96 animate-spin-slow text-sun/70" viewBox="0 0 200 200" fill="none" aria-hidden><circle cx="100" cy="100" r="90" stroke="currentColor" strokeDasharray="2 8" /><circle cx="100" cy="100" r="60" stroke="currentColor" strokeOpacity=".5" /></svg>
          <div className="absolute bottom-5 left-5 animate-float-soft rounded-2xl bg-sun px-5 py-4 text-sun-foreground sm:bottom-8 sm:left-8">
            <p className="font-serif text-xl leading-tight sm:text-2xl">Built in Rwanda.<br /><span className="italic">Imagining beyond.</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  const p = [["01", "Imagine differently.", "We question existing approaches and explore better possibilities."], ["02", "Build meaningfully.", "We turn ideas into useful products that address real problems."], ["03", "Grow together.", "We believe great technology grows through collaboration and shared ambition."]];
  return (
    <section id="about" className="scroll-mt-20 py-28 sm:py-40">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2 lg:gap-24`}>
        <div>
          <Reveal><Eyebrow>01 / THE COMPANY</Eyebrow></Reveal>
          <Reveal delay={0.1}><h2 className="mt-5 font-serif text-5xl leading-[1] sm:text-7xl">Rooted in Rwanda.<br /><span className="italic text-primary">Built for what's next.</span></h2></Reveal>
          <Reveal delay={0.2} className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>Amawi is a Rwandan software and technology company driven by the belief that meaningful innovation begins with imagination.</p>
            <p>Based in Gikondo, Kigali, we bring ideas to life through thoughtful software engineering, creative problem-solving and a deep interest in how technology can improve everyday experiences.</p>
            <p className="text-foreground">We don't just imagine what technology could be. We work to build it.</p>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="group overflow-hidden rounded-[2rem]">
          <img src={kigali} alt="Kigali's modern skyline among green hills" width={1200} height={1440} loading="lazy" className="aspect-[5/6] w-full object-cover transition duration-1000 group-hover:scale-105" />
        </Reveal>
      </div>
      <div className={`${wrap} mt-20 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-3`}>
        {p.map(([n, t, d], i) => (
          <Reveal key={n} delay={i * 0.1} className="h-full bg-background p-8 sm:p-10">
            <p className="text-sm font-semibold text-primary">{n}</p>
            <h3 className="mt-6 font-serif text-3xl">{t}</h3>
            <p className="mt-3 text-muted-foreground">{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Philosophy() {
  return (
    <section className="relative overflow-hidden bg-deep py-28 text-deep-foreground sm:py-40">
      <div className="pointer-events-none absolute right-[-10rem] top-1/2 -translate-y-1/2 opacity-90 sm:right-[-4rem]" aria-hidden>
        <svg className="h-[36rem] w-[36rem] animate-spin-slow" viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="96" stroke="currentColor" strokeOpacity=".15" />
          <circle cx="100" cy="100" r="70" stroke="currentColor" strokeOpacity=".2" strokeDasharray="1 6" />
          <circle cx="100" cy="100" r="44" stroke="currentColor" strokeOpacity=".25" />
          <circle cx="100" cy="4" r="4" className="fill-sun" />
          <circle cx="170" cy="100" r="2.5" className="fill-sun" />
        </svg>
        <span className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 animate-pulse-dot rounded-full bg-sun" />
      </div>
      <div className={`${wrap} relative`}>
        <Reveal><Eyebrow light>OUR PHILOSOPHY</Eyebrow></Reveal>
        <Reveal delay={0.1}><h2 className="mt-6 max-w-4xl font-serif text-[clamp(3rem,8vw,7.5rem)] leading-[0.95]">We believe in the <span className="italic text-sun">unrealities.</span></h2></Reveal>
        <Reveal delay={0.2} className="mt-10 max-w-xl space-y-5 text-lg leading-relaxed text-deep-foreground/80">
          <p>Every remarkable innovation begins as something that doesn't exist yet.</p>
          <p>A possibility someone else hasn't considered. A problem someone hasn't solved differently. An experience that hasn't been imagined.</p>
          <p className="text-deep-foreground">At Amawi, we believe those possibilities deserve to be explored, challenged and built.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Product({ cat, name, head, body, points, pos, extra, visual, flip, tint }: { cat: string; name: string; head: string; body: string[]; points: [string, string][]; pos: string; extra: React.ReactNode; visual: React.ReactNode; flip?: boolean; tint: string }) {
  return (
    <article className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
      <Reveal className={`flex justify-center rounded-[2rem] py-14 ${tint} ${flip ? "lg:order-2" : ""}`} y={40}>{visual}</Reveal>
      <div>
        <Reveal><p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground">{cat}</p></Reveal>
        <Reveal delay={0.05}><div className="mt-4 flex flex-wrap items-center gap-3"><h3 className="font-serif text-6xl">{name}</h3><span className="rounded-full bg-sun-soft px-3 py-1 text-xs font-semibold">An Amawi product · In development</span></div></Reveal>
        <Reveal delay={0.1}><p className="mt-4 font-serif text-3xl italic text-primary">{head}</p></Reveal>
        <Reveal delay={0.15} className="mt-6 space-y-4 leading-relaxed text-muted-foreground">{body.map((b) => <p key={b}>{b}</p>)}</Reveal>
        <Reveal delay={0.2}><ul className="mt-8 grid gap-5 sm:grid-cols-2">{points.map(([t, d]) => <li key={t} className="border-t border-border pt-4"><p className="font-semibold">{t}</p><p className="mt-1 text-sm text-muted-foreground">{d}</p></li>)}</ul></Reveal>
        <Reveal delay={0.25}>{extra}<p className="mt-8 border-l-2 border-sun pl-4 font-serif text-2xl">{pos}</p></Reveal>
      </div>
    </article>
  );
}

export function Products() {
  return (
    <section id="products" className="scroll-mt-20 py-28 sm:py-40">
      <div className={wrap}>
        <div className="max-w-3xl">
          <Reveal><Eyebrow>02 / WHAT WE'RE BUILDING</Eyebrow></Reveal>
          <Reveal delay={0.1}><h2 className="mt-5 font-serif text-5xl leading-[1] sm:text-7xl">Ideas are better when they become <span className="italic text-primary">real.</span></h2></Reveal>
          <Reveal delay={0.2}><p className="mt-6 text-lg text-muted-foreground">We are developing technology products designed around real people, everyday challenges and better digital experiences.</p></Reveal>
        </div>
        <div className="mt-24 space-y-32">
          <Product
            cat="LIVE COMMERCE / DIGITAL MARKETPLACE" name="Astala" head="Shopping becomes an experience." tint="bg-sun-soft"
            body={["Astala is a live-commerce platform that reimagines how people discover, showcase and buy products online.", "Instead of relying only on static product listings, Astala brings sellers and customers together through live shopping experiences, where products can be demonstrated, questions can be answered and communities can interact in real time."]}
            points={[["Live product discovery", "Customers can discover products through live video sessions."], ["Real conversations", "Buyers can interact with sellers, ask questions and see products demonstrated."], ["More engaging selling", "Sellers can showcase their products in a dynamic environment."], ["Community-driven shopping", "Shopping becomes more interactive, social and human."]]}
            extra={<p className="mt-8 text-sm leading-relaxed text-muted-foreground">Conventional social platforms prioritize general content and engagement. Astala is designed around the actual shopping journey: discovering products, understanding them, interacting with sellers and making informed purchasing decisions.</p>}
            pos="Not just another marketplace. A more human way to discover and shop." visual={<AstalaMockup />}
          />
          <Product
            flip cat="PERSONAL FINANCE / DEBT AND CREDIT MANAGEMENT" name="Ikayi Yange" head="Know what you owe. Know what you're owed." tint="bg-secondary"
            body={["Ikayi Yange is a simple digital solution designed to help people keep track of debts and credits in their everyday lives.", "Whether someone has borrowed money, lent money to a friend, paid something on someone's behalf or needs to remember an outstanding balance, Ikayi Yange helps them keep everything organized."]}
            points={[["Money you lent", "Remember money you lent to a friend or family member."], ["Money you borrowed", "Track what you borrowed and what is left to repay."], ["Payments & repayments", "Record each payment so balances update clearly."], ["A clear record", "Know who owes you, whom you owe, and what was agreed."]]}
            extra={<p className="mt-8 rounded-2xl bg-sun-soft p-5 text-sm"><b>Ikayi Yange</b> — your personal record of what is owed and what is paid.</p>}
            pos="Making everyday financial relationships easier to manage." visual={<IkayiMockup />}
          />
        </div>
      </div>
    </section>
  );
}

export function Approach() {
  const steps = [[Compass, "01", "Discover", "We explore problems, listen to people and identify opportunities where technology can make a difference."], [Lightbulb, "02", "Imagine", "We challenge existing approaches and design better ways to solve those problems."], [Hammer, "03", "Build", "We transform ideas into practical software products through design, engineering, experimentation and continuous improvement."]] as const;
  return (
    <section id="approach" className="scroll-mt-20 bg-secondary py-28 sm:py-40">
      <div className={wrap}>
        <Reveal><Eyebrow>03 / HOW WE THINK</Eyebrow></Reveal>
        <Reveal delay={0.1}><h2 className="mt-5 max-w-4xl font-serif text-5xl leading-[1] sm:text-7xl">From an unconventional idea to something people <span className="italic text-primary">can use.</span></h2></Reveal>
        <ol className="relative mt-20 grid gap-12 md:grid-cols-3 md:gap-8">
          <div className="absolute left-6 top-0 h-full w-px bg-border md:left-0 md:top-6 md:h-px md:w-full" aria-hidden />
          {steps.map(([Icon, n, t, d], i) => (
            <Reveal key={n} delay={i * 0.15} className="relative pl-20 md:pl-0">
              <li className="list-none">
                <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background transition hover:bg-sun md:relative"><Icon className="h-5 w-5 text-primary" /></span>
                <p className="mt-0 text-sm font-semibold text-primary md:mt-8">{n}</p>
                <h3 className="mt-2 font-serif text-4xl">{t}</h3>
                <p className="mt-3 max-w-sm text-muted-foreground">{d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Journey() {
  const m: [string, string][] = [["Founded", "Amawi established as a Rwandan technology company."], ["Registered", "Registration under the Rwanda Development Board (RDB)."], ["Building", "Development of Astala."], ["Building", "Development of Ikayi Yange."], ["Now", "Beginning direct engagement with businesses and potential partners."]];
  return (
    <section className="py-28 sm:py-40">
      <div className={`${wrap} grid gap-16 lg:grid-cols-[1fr_1.2fr]`}>
        <div>
          <Reveal><Eyebrow>04 / OUR JOURNEY</Eyebrow></Reveal>
          <Reveal delay={0.1}><h2 className="mt-5 font-serif text-5xl leading-[1] sm:text-7xl">We're just getting <span className="italic text-primary">started.</span></h2></Reveal>
          <Reveal delay={0.2}><p className="mt-6 max-w-md text-lg text-muted-foreground">Amawi is an evolving technology company with ambitions that go beyond what already exists. We are building products, exploring new possibilities and establishing meaningful relationships along the way.</p></Reveal>
        </div>
        <div>
          <ol className="relative border-l border-border">
            {m.map(([k, t], i) => (
              <Reveal key={t} delay={i * 0.08} className="relative pb-10 pl-8 last:pb-0">
                <li className="list-none">
                  <span className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-background ${i === m.length - 1 ? "animate-pulse-dot bg-sun" : "bg-primary"}`} />
                  <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground">{k.toUpperCase()}</p>
                  <p className="mt-1 font-serif text-2xl sm:text-3xl">{t}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-14 rounded-3xl border border-dashed border-border p-8 text-center">
            <Sparkles className="mx-auto h-6 w-6 text-sun" />
            <p className="mt-3 font-serif text-2xl">Awards & recognitions</p>
            <p className="mt-1 text-sm text-muted-foreground">This space is reserved for the milestones still ahead of us.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const info = [[Mail, "Email", EMAIL, `mailto:${EMAIL}`], [Phone, "Phone", PHONE, TEL], [MessageCircle, "WhatsApp", "Chat with us on WhatsApp", WHATSAPP], [MapPin, "Location", "Gikondo, Kigali, Rwanda.", null], [BadgeCheck, "Registration", "Registered under the Rwanda Development Board.", null]] as const;
  return (
    <section id="contact" className="scroll-mt-20 bg-secondary py-28 sm:py-40">
      <div className={wrap}>
        <Reveal><Eyebrow>05 / LET'S TALK</Eyebrow></Reveal>
        <Reveal delay={0.1}><h2 className="mt-5 font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.95]">Have an idea?<br /><span className="italic text-primary">Let's make it happen.</span></h2></Reveal>
        <Reveal delay={0.2}><p className="mt-6 max-w-2xl text-lg text-muted-foreground">Whether you're a business looking for a technology partner, an organization exploring an innovative solution, or someone with an ambitious idea, we'd love to hear from you.</p></Reveal>
        <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <ul className="space-y-6">
              {info.map(([Icon, l, v, href]) => (
                <li key={l} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-background"><Icon className="h-4 w-4 text-primary" /></span>
                  <div><p className="text-xs font-semibold tracking-widest text-muted-foreground">{l.toUpperCase()}</p>
                    {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="mt-1 block font-medium transition hover:text-primary">{v}</a> : <p className="mt-1 font-medium">{v}</p>}</div>
                </li>
              ))}
            </ul>
            <a href={`mailto:${EMAIL}`} className="mt-10 inline-flex rounded-full bg-sun px-6 py-3 text-sm font-semibold text-sun-foreground transition hover:-translate-y-0.5">Prefer email? Write to us ↗</a>
          </Reveal>
          <Reveal delay={0.1}><ContactForm /></Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const [show, setShow] = useState(false);
  useEffect(() => { const on = () => setShow(window.scrollY > 800); window.addEventListener("scroll", on, { passive: true }); return () => window.removeEventListener("scroll", on); }, []);
  return (
    <footer className="border-t border-border py-16">
      <div className={`${wrap} grid gap-10 md:grid-cols-3`}>
        <div><Logo /><p className="mt-4 font-serif text-2xl italic">We believe in the unrealities.</p><p className="mt-1 text-sm text-muted-foreground">Imagining and building from Kigali, Rwanda.</p></div>
        <ul className="space-y-2 text-sm">{NAV.map(([l, h]) => <li key={h}><a href={h} className="hover:text-primary">{l === "Our products" ? "Products" : l}</a></li>)}</ul>
        <div className="space-y-2 text-sm">
          <a href={`mailto:${EMAIL}`} className="block hover:text-primary">{EMAIL}</a>
          <a href={TEL} className="block hover:text-primary">{PHONE}</a>
          <p className="text-muted-foreground">Kigali, Rwanda.</p>
        </div>
      </div>
      <div className={`${wrap} mt-14 flex flex-col justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row`}>
        <p>© 2026 Amawi. All rights reserved.</p>
        <p className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse-dot rounded-full bg-sun" />Always imagining what's next.</p>
      </div>
      <a href="#top" aria-label="Back to top" className={`fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all hover:bg-deep ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}><ArrowUp className="h-5 w-5" /></a>
    </footer>
  );
}
