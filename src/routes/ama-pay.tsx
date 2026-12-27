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
      .amapay-page { min-height:100vh; background:#f7f8f5; color:#17231e; }
      .amapay-header { height:76px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid rgba(23,35,30,.09); }
      .amapay-header .brand { color:#17231e; }
      .amapay-header .brand .logo-image { filter:none; }
      .amapay-back { display:inline-flex; align-items:center; gap:8px; color:#536158; font-size:13px; text-decoration:none; }
      .amapay-back:hover { color:#17231e; }
      .amapay-main { max-width:1080px; padding-top:clamp(66px,9vw,112px); padding-bottom:100px; }
      .amapay-hero { max-width:690px; margin-bottom:58px; }
      .amapay-eyebrow { color:#668000; font-size:10px; font-weight:750; letter-spacing:.17em; }
      .amapay-hero h1 { margin-top:20px; font-size:clamp(42px,7vw,76px); line-height:1.02; letter-spacing:-.07em; font-weight:750; }
      .amapay-hero > p:last-child { max-width:540px; margin-top:20px; color:#68756d; font-size:15px; line-height:1.8; }
      .amapay-products-heading { display:flex; justify-content:space-between; align-items:center; gap:16px; margin-bottom:20px; }
      .amapay-products-heading h2 { color:#637067; font-size:10px; font-weight:750; letter-spacing:.15em; }
      .amapay-products-heading span { color:#8b968e; font-size:11px; }
      .amapay-product-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:22px; }
      .amapay-product-card { display:flex; flex-direction:column; min-width:0; min-height:0; padding:0; border:0; border-radius:0; background:transparent; box-shadow:none; }
      .amapay-product-art { position:relative; display:flex; width:100%; aspect-ratio:1.22 / 1; height:auto; align-items:center; justify-content:center; overflow:hidden; border-radius:40px; background:#fff; isolation:isolate; transition:transform .5s cubic-bezier(.2,.7,.3,1); }\n      .amapay-product-card:hover .amapay-product-art { transform:translateY(-5px); }\n      .amapay-ikayi-art { background:#fff; }\n      .amapay-amamara-art { background:#C5F500; }\n      .amapay-amamara-art strong { position:absolute; z-index:2; top:clamp(46px,5.2vw,56px); left:0; right:0; padding-inline:18px; color:#202820; text-align:center; font-family:"Playfair Display",Georgia,serif; font-size:clamp(19px,2.25vw,29px); font-weight:500; line-height:1.15; letter-spacing:-.035em; pointer-events:none; }
      .amapay-product-art img { width:100%; height:100%; object-fit:contain; object-position:center; }\n      .amapay-amamara-art img { width:112%; height:112%; max-width:none; object-position:center bottom; padding:76px 0 4px; }
      .amapay-product-copy { padding:0; margin-top:26px; }
      .amapay-product-copy h3 { font-size:30px; font-weight:400; letter-spacing:-.045em; }
      .amapay-product-copy p { min-height:54px; max-width:390px; margin-top:13px; color:#718077; font-size:13px; line-height:1.7; }
      .amapay-product-status { display:flex; align-items:center; gap:8px; margin-top:18px; padding:0; color:#66736a; font-size:11px; }
      .amapay-product-status svg { color:#6e9200; }
      .amapay-bottom-note { display:flex; align-items:flex-start; gap:13px; max-width:540px; margin-top:44px; color:#6c7970; font-size:12px; line-height:1.75; }
      .amapay-bottom-note > span { display:grid; width:34px; height:34px; flex:0 0 34px; place-items:center; border-radius:11px; background:#eaf2d2; color:#536d00; }
      .amapay-language-control { display:flex; align-items:center; gap:4px; padding:4px; border:1px solid rgba(23,35,30,.12); border-radius:999px; background:#fff; }
      .amapay-language-control button { min-width:42px; padding:7px 10px; border-radius:999px; color:#66736a; font-size:11px; font-weight:700; }
      .amapay-language-control button.is-active { background:#c5f500; color:#17231e; }
      @media(max-width:640px) { .amapay-header { height:66px; } .amapay-main { padding-top:62px; padding-bottom:72px; } .amapay-product-grid { grid-template-columns:1fr; gap:44px; } .amapay-product-art { aspect-ratio:1.2 / 1; border-radius:30px; } .amapay-product-copy { margin-top:20px; } .amapay-product-copy h3 { font-size:27px; } .amapay-amamara-art strong { top:40px; font-size:clamp(19px,5.5vw,25px); } .amapay-amamara-art img { padding:68px 0 4px; } .amapay-hero { margin-bottom:44px; } }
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
          <article className="amapay-product-card">
            <div className="amapay-product-art amapay-ikayi-art"><img src="/ikayi-asset.png" alt="Ikayi Yange" /></div>
            <div className="amapay-product-copy"><h3>Ikayi Yange</h3><p>{t.ikayiDescription}</p></div>
            <div className="amapay-product-status"><Check size={15} /> {t.coming}</div>
          </article>
          <article className="amapay-product-card">
            <div className="amapay-product-art amapay-amamara-art"><strong>Be seen everywhere.</strong><img src="/amamara-asset.png" alt="Amamara" /></div>
            <div className="amapay-product-copy"><h3>Amamara</h3><p>{t.amamaraDescription}</p></div>
            <div className="amapay-product-status"><Check size={15} /> {t.coming}</div>
          </article>
        </div>
      </section>
      <p className="amapay-bottom-note"><span><CreditCard size={17} /></span>{t.note}</p>
    </main>
  </div>;
}
