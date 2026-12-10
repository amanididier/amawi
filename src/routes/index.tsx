import { createFileRoute } from "@tanstack/react-router";
import { Nav, Hero, About, Philosophy, Products, Approach, Journey, Contact, Footer } from "@/components/amawi/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Amawi | We Believe in the Unrealities" },
      { name: "description", content: "Amawi is a Rwandan technology company in Gikondo, Kigali, imagining and building innovative software products like Astala and Ikayi Yange." },
      { property: "og:title", content: "Amawi | We Believe in the Unrealities" },
      { property: "og:description", content: "Built in Rwanda. Imagining beyond. Discover Astala and Ikayi Yange." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="font-sans text-foreground antialiased">
      <Nav />
      <main><Hero /><About /><Philosophy /><Products /><Approach /><Journey /><Contact /></main>
      <Footer />
    </div>
  );
}
