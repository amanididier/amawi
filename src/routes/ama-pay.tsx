import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, CreditCard } from "lucide-react";
import { Logo } from "@/components/amawi/Sections";

type Language = "en" | "rw";

export const Route = createFileRoute("/ama-pay")({
  validateSearch: (search: Record<string, unknown>): { lang?: Language } => ({
    lang: search.lang === "rw" ? "rw" : "en",
  }),
  head: () => ({
    meta: [
      { title: "Ama Pay | Subscriptions by Amawi" },
      { name: "description", content: "Manage subscriptions for Amawi products in one place." },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: AmaPayPage,
});

const copy = {
  en: {
    eyebrow: "AMA PAY · BY AMAWI",
    title: "One place for your subscriptions.",
    intro: "Choose the Amawi product you want to subscribe to. Your plans and payment options will live here.",
    choose: "YOUR PRODUCTS",
    ikayiDescription: "Keep track of your money, payments, debtors and creditors with clarity.",
    amamaraDescription: "Create adverts, reach more customers and understand what people say about your business.",
    coming: "Subscription options coming soon",
    note: "We’re preparing a simple and secure way to manage your subscriptions.",
    back: "Back to Amawi",
    language: "Language",
  },
  rw: {
    eyebrow: "AMA PAY · BY AMAWI",
    title: "Aho gucunga serivisi wishyurira.",
    intro: "Hitamo igicuruzwa cya Amawi ushaka kwiyandikisha. Amahitamo yo kwishyura azaboneka hano.",
    choose: "IBICURUZWA BYACU",
    ikayiDescription: "Kurikirana amafaranga yawe, ubwishyu, abo urimo n’abakurimo mu buryo bworoshye.",
    amamaraDescription: "Kora amatangazo, shaka abakiriya benshi kandi umenye icyo abantu bavuga ku bucuruzi bwawe.",
    coming: "Amahitamo yo kwiyandikisha araza vuba",
    note: "Turimo gutegura uburyo bworoshye kandi bwizewe bwo gucunga ubwishyu bwawe.",
    back: "Subira kuri Amawi",
    language: "Ururimi",
  },
} as const;

function AmaPayPage() {
  const search = Route.useSearch();
  const [language, setLanguage] = useState<Language>(search.lang ?? "en");
  const [notice, setNotice] = useState<string | null>(null);
  useEffect(() => {
    const preferred = search.lang ?? (localStorage.getItem("amawi-language") === "rw" ? "rw" : "en");
    setLanguage(preferred);
  }, [search.lang]);
  const t = copy[language];
  const changeLanguage = (next: Language) => {
    setLanguage(next);
    try { localStorage.setItem("amawi-language", next); } catch { /* Storage is optional. */ }
  };

  return <div className="amawi-site amapay-page min-h-screen font-sans antialiased" lang={language}>
    <style>{`
      .amapay-page { min-height:100vh; background:var(--background); color:var(--foreground); }
      .amapay-header { height:76px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--border); }
      .amapay-header .brand { font-size:26px; font-weight:750; }
      .amapay-header .brand img { width:36px; height:25px; object-fit:contain; }
      .amapay-language-dialog .brand { display:inline-flex; margin-bottom:28px; font-size:22px; font-weight:750; }
      .amapay-language-dialog .brand img { width:38px; height:27px; object-fit:contain; }
      .amapay-back { display:inline-flex; align-items:center; gap:8px; color:var(--muted-foreground); font-size:13px; text-decoration:none; }
      .amapay-back:hover { color:var(--foreground); }
      .amapay-main { max-width:1080px; padding-top:clamp(66px,9vw,112px); padding-bottom:100px; }
      .amapay-hero { max-width:690px; margin-bottom:58px; }
      .amapay-eyebrow { color:#668000; font-size:10px; font-weight:750; letter-spacing:.17em; }
      .amapay-hero h1 { margin-top:20px; font-size:clamp(42px,7vw,76px); line-height:1.02; letter-spacing:-.07em; font-weight:750; }
      .amapay-hero > p:last-child { max-width:540px; margin-top:20px; color:var(--muted-foreground); font-size:15px; line-height:1.8; }
      .amapay-products-heading { display:flex; justify-content:space-between; align-items:center; gap:16px; margin-bottom:20px; }
      .amapay-products-heading h2 { color:var(--muted-foreground); font-size:10px; font-weight:750; letter-spacing:.15em; }
      .amapay-products-heading span { color:var(--muted-foreground); font-size:11px; }
      .amapay-product-grid { display:grid; width:min(100%,1040px); margin-inline:auto; grid-template-columns:repeat(2,minmax(0,1fr)); gap:32px; align-items:start; }
      .amapay-product-card { display:flex; min-width:0; flex-direction:column; }
      .amapay-page .product-stage { position:relative; width:100%; aspect-ratio:1.22 / 1; height:auto; padding:0; border:0; border-radius:32px; background:#eef2ed; display:flex; align-items:center; justify-content:center; overflow:hidden; isolation:isolate; }
      .amapay-page .ikayi-stage,.amapay-page .amamara-stage { background:#eef2ed; }
      .amapay-page .product-image { display:block; width:100%; height:100%; object-fit:cover; object-position:center; }
      .amapay-page .amamara-stage .product-image { width:112%; height:112%; max-width:none; object-fit:contain; object-position:center bottom; padding:76px 0 4px; }
      .amapay-page .amamara-artwork-headline { position:absolute; z-index:2; top:clamp(46px,5.2vw,56px); left:0; right:0; padding-inline:18px; color:#202820; text-align:center; font-family:"Playfair Display",Georgia,serif; font-size:clamp(19px,2.25vw,29px); font-weight:500; line-height:1.15; letter-spacing:-.035em; pointer-events:none; }
      .amapay-page .product-info { display:flex; justify-content:space-between; align-items:center; margin-top:22px; }
      .amapay-page .product-info h3 { margin-top:0; font-size:clamp(1.55rem,2.5vw,2rem); font-weight:400; letter-spacing:-.05em; }
      .amapay-page .product-item > p { max-width:360px; margin-top:9px; color:var(--muted-foreground); font-size:12.5px; line-height:1.65; }
      .amapay-page .product-visit-link { display:inline-flex; min-height:48px; width:max-content; align-items:center; justify-content:center; gap:10px; margin-top:22px; padding:0 23px; border:1px solid var(--foreground); border-radius:999px; color:var(--foreground); background:transparent; font-size:13px; font-weight:600; letter-spacing:-.02em; text-decoration:none; transition:color .22s ease,background-color .22s ease,transform .3s cubic-bezier(.2,.7,.3,1); cursor:pointer; }
      .amapay-page .product-visit-link:hover { color:var(--background); background:var(--foreground); transform:translateY(-2px); }
      .amapay-page .product-visit-link svg { transition:transform .22s ease; }
      .amapay-page .product-visit-link:hover svg { transform:translate(2px,-2px); }
      .amapay-notice { margin-top:22px; color:var(--muted-foreground); font-size:12px; line-height:1.7; }
      .amapay-language-control { display:flex; align-items:center; gap:4px; padding:4px; border:1px solid var(--border); border-radius:999px; background:var(--background); }
      .amapay-language-control button { min-width:42px; padding:7px 10px; border-radius:999px; color:var(--muted-foreground); font-size:11px; font-weight:700; }
      .amapay-language-control button.is-active { background:#c5f500; color:#17231e; }
      @media(max-width:640px) {
        .amapay-header { height:66px; }
        .amapay-main { padding-top:62px; padding-bottom:72px; }
        .amapay-product-grid { grid-template-columns:1fr; gap:34px; }
        .amapay-page .product-stage { aspect-ratio:1.2 / 1; border-radius:24px; }
        .amapay-page .product-info { margin-top:18px; }
        .amapay-page .product-info h3 { font-size:1.7rem; }
        .amapay-page .product-item > p { font-size:12px; }
        .amapay-page .amamara-artwork-headline { top:40px; font-size:clamp(19px,5.5vw,25px); }
        .amapay-page .amamara-stage .product-image { padding:68px 0 4px; }
        .amapay-hero { margin-bottom:44px; }
      }
      @media(prefers-reduced-motion:reduce) { .amapay-page .product-visit-link,.amapay-page .product-visit-link svg { transition:none !important; } }
    `}</style>
    <header className="amapay-header page-wrap">
      <Logo />
      <div className="flex items-center gap-4">
        <div className="amapay-language-control" role="group" aria-label={t.language}>
          <button type="button" className={language === "en" ? "is-active" : ""} aria-pressed={language === "en"} onClick={() => changeLanguage("en")}>EN</button>
          <button type="button" className={language === "rw" ? "is-active" : ""} aria-pressed={language === "rw"} onClick={() => changeLanguage("rw")}>RW</button>
        </div>
        <Link to="/" className="amapay-back"><ArrowLeft size={15} /> <span>{t.back}</span></Link>
      </div>
    </header>
    <main className="amapay-main page-wrap">
      <section className="amapay-hero">
        <p className="amapay-eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
      </section>
      <section aria-labelledby="amapay-products-title">
        <div className="amapay-products-heading"><h2 id="amapay-products-title">{t.choose}</h2><span>02 PRODUCTS</span></div>
        <div className="amapay-product-grid">
          <article className="product-item product-feature-card amapay-product-card">
            <div className="product-stage ikayi-stage"><img className="product-image" src="/ikayi-asset.png" alt="Ikayi Yange product preview" loading="lazy" decoding="async" /></div>
            <div className="product-info"><div><h3>Ikayi Yange</h3></div></div>
            <p>{language === "en" ? "A simple way to keep track of your money, payments and what you owe." : t.ikayiDescription}</p>
            <button type="button" className="product-visit-link" onClick={() => setNotice("Ikayi Yange")}>Subscribe <ArrowUpRight size={16} /></button>
          </article>
          <article className="product-item product-feature-card amapay-product-card">
            <div className="product-stage amamara-stage"><span className="amamara-artwork-headline">Be seen everywhere.</span><img className="product-image" src="/amamara-asset.png" alt="Amamara marketing product preview" loading="lazy" decoding="async" /></div>
            <div className="product-info"><div><h3>Amamara</h3></div></div>
            <p>{language === "en" ? "Make adverts that attract customers and stay on top of what people say about your business." : t.amamaraDescription}</p>
            <button type="button" className="product-visit-link" onClick={() => setNotice("Amamara")}>Subscribe <ArrowUpRight size={16} /></button>
          </article>
        </div>
        {notice && <p className="amapay-notice" role="status">{language === "en" ? `Subscription options for ${notice} are coming soon. We'll let you know when they're ready.` : `Amahitamo yo kwiyandikisha kuri ${notice} azaboneka vuba.`}</p>}
      </section>
    </main>
  </div>;
}
