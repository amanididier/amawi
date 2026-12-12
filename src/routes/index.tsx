import { useEffect, useState } from "react";
import { ThemeToggle, type Theme } from "@/components/amawi/ThemeToggle";
import { createFileRoute } from "@tanstack/react-router";
import { Nav, Hero, About, Philosophy, Products, Approach, Journey, Contact, Footer } from "@/components/amawi/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Amawi — We Build What’s Next" },
      { name: "description", content: "Independent thinking. Real-world technology. Meet Amawi, a Kigali-based software company building Astala and Ikayi Yange." },
      { property: "og:title", content: "Amawi — We Build What’s Next" },
      { property: "og:description", content: "Built in Rwanda. Imagining beyond. Discover Astala and Ikayi Yange." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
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
      <Nav />
      <main><Hero /><About /><Philosophy /><Products /><Approach /><Journey /><Contact /></main>
      <Footer />
      <ThemeToggle theme={theme} onChange={changeTheme} />
    </div>
  );
}
