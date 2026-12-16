import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { JobApplication } from "@/components/site/JobApplication";
import { Footer } from "@/components/site/Footer";
import { BackToTop } from "@/components/site/BackToTop";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/trabaja-con-nosotros")({
  head: () => ({
    meta: [
      { title: "Trabajá con nosotros · AFP Viajes" },
      {
        name: "description",
        content:
          "Sumate al equipo de AFP Viajes. Cargá tus datos y tu currículum para futuras búsquedas de choferes, logística y administración en Zárate y la región.",
      },
      { property: "og:title", content: "Trabajá con nosotros · AFP Viajes" },
      {
        property: "og:description",
        content: "Cargá tus datos y tu CV para sumarte al equipo de AFP Viajes.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: TrabajaConNosotros,
});

function TrabajaConNosotros() {
  return (
    <main className="min-h-dvh bg-carbon">
      <Header />
      <JobApplication />
      <Footer />
      <BackToTop />
      <Toaster richColors theme="dark" />
    </main>
  );
}
