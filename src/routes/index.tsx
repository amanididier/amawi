import { useEffect, useState } from "react";
import { ThemeToggle, type Theme } from "@/components/amawi/ThemeToggle";
import { createFileRoute } from "@tanstack/react-router";
import { Nav, Hero, About, Philosophy, Products, Approach, Journey, Contact, Footer } from "@/components/amawi/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Amawi | Software & Technology Company in Kigali, Rwanda" },
      { name: "description", content: "Meet Amawi, a Rwanda-based technology company in Kigali creating Astala live commerce and Ikayi Yange personal finance. We imagine, design and build software for real-world needs." },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:title", content: "Amawi | Software & Technology Company in Kigali, Rwanda" },
      { property: "og:description", content: "Built in Rwanda. Discover Astala live commerce and Ikayi Yange personal finance, two products from Amawi." },
      { property: "og:url", content: "https://amawi.vercel.app/" },
      { property: "og:site_name", content: "Amawi" },
      { property: "og:locale", content: "en_RW" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Amawi | Software & Technology Company in Kigali, Rwanda" },
      { name: "twitter:description", content: "Built in Rwanda. Discover Astala live commerce and Ikayi Yange personal finance." },
    ],
  }),
  component: Index,
});

function Index() {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    try { const saved = localStorage.getItem("amawi-theme"); if (saved === "light" || saved === "dark") setTheme(saved); } catch { /* Storage is optional. */ }
  }, []);
  const changeTheme = (next: Theme) => {
    setTheme(next);
    try { localStorage.setItem("amawi-theme", next); } catch { /* Storage is optional. */ }
  };
  return (
    <div className={`amawi-site ${theme === "dark" ? "dark" : ""} font-sans text-foreground antialiased`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [ { "@type": "Organization", "@id": "https://amawi.vercel.app/#organization", "name": "Amawi", "url": "https://amawi.vercel.app/", "logo": "https://amawi.vercel.app/brand/amawi-logo-light-mode.png", "description": "A Kigali, Rwanda technology company imagining, designing and building software products.", "address": { "@type": "PostalAddress", "addressLocality": "Kigali", "addressCountry": "RW" } }, { "@type": "WebSite", "@id": "https://amawi.vercel.app/#website", "url": "https://amawi.vercel.app/", "name": "Amawi", "publisher": { "@id": "https://amawi.vercel.app/#organization" }, "inLanguage": "en" }, { "@type": "SoftwareApplication", "name": "Astala", "applicationCategory": "ShoppingApplication", "operatingSystem": "Web", "description": "A live commerce product concept for discovering products, connecting with sellers and shopping with confidence.", "publisher": { "@id": "https://amawi.vercel.app/#organization" } }, { "@type": "SoftwareApplication", "name": "Ikayi Yange", "applicationCategory": "FinanceApplication", "operatingSystem": "Web", "description": "A personal finance product concept for keeping track of what you owe and what you are owed.", "publisher": { "@id": "https://amawi.vercel.app/#organization" } } ] }) }} />
      <Nav />
      <main><Hero /><About /><Philosophy /><Products /><Approach /><Journey /><Contact /></main>
      <Footer />
      <ThemeToggle theme={theme} onChange={changeTheme} />
    </div>
  );
}
