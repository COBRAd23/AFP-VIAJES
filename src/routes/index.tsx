import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Pillars } from "@/components/site/Pillars";
import { Services } from "@/components/site/Services";
import { Fleet } from "@/components/site/Fleet";
import { Clients } from "@/components/site/Clients";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { BackToTop } from "@/components/site/BackToTop";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AFP Viajes · Transporte corporativo 24/7 en Zárate" },
      {
        name: "description",
        content:
          "Transporte empresarial 24 horas para industrias de operación continua en Zárate y la región. Combis ejecutivas, autos corporativos, refuerzos y servicios especiales.",
      },
      { property: "og:title", content: "AFP Viajes · Transporte corporativo 24/7" },
      {
        property: "og:description",
        content:
          "Puntualidad, seguridad y continuidad operativa para las industrias de Zárate. Cotizá tu servicio corporativo.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-dvh bg-carbon">
      <Header />
      <Hero />
      <About />
      <Pillars />
      <Services />
      <Fleet />
      <Clients />
      <Contact />
      <Footer />
      <BackToTop />
      <Toaster richColors theme="dark" />
    </main>
  );
}
