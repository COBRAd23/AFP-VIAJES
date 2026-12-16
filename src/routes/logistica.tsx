import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Logistics } from "@/components/site/Logistics";
import { Contact, type Faq } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { BackToTop } from "@/components/site/BackToTop";
import { Toaster } from "@/components/ui/sonner";

const FAQS_LOGISTICA: Faq[] = [
  {
    q: "¿Qué tipo de cargas transportan?",
    a: "Paquetería y cargas empresariales, materiales e insumos industriales, repuestos, herramientas, documentación y mercadería compatible con la unidad.",
  },
  {
    q: "¿Qué capacidad tiene la unidad?",
    a: "Trabajamos con una Peugeot Partner 1.6 HDi 92 de 3,9 m³ de volumen útil y 865 kg de capacidad de carga.",
  },
  {
    q: "¿Hacen envíos urgentes?",
    a: "Sí. Con la modalidad Express prioritario resolvemos envíos que requieren atención inmediata, como repuestos críticos o documentación.",
  },
  {
    q: "¿Ofrecen servicios recurrentes para empresas?",
    a: "Sí. Podés contratar traslados programados, recorridos fijos, una unidad dedicada, media jornada o jornada completa, o un abono mensual.",
  },
  {
    q: "¿Viajan fuera de Zárate?",
    a: "Sí. Además de la zona, hacemos traslados de media y larga distancia. Contanos origen y destino y te pasamos una propuesta.",
  },
];

export const Route = createFileRoute("/logistica")({
  head: () => ({
    meta: [
      { title: "AFP Logística · Transporte liviano y distribución en Zárate" },
      {
        name: "description",
        content:
          "Paquetería, logística industrial, repuestos, envíos urgentes y distribución para empresas, industrias y comercios de Zárate y la región. Cotizá tu envío.",
      },
      { property: "og:title", content: "AFP Logística · Llevamos tu carga a destino. Siempre." },
      {
        property: "og:description",
        content:
          "Transporte liviano para empresas: envíos punto a punto, express, programados, rutas de distribución y unidades dedicadas.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LogisticaPage,
});

function LogisticaPage() {
  return (
    <main className="min-h-dvh bg-carbon">
      <Header />
      <Logistics />
      <Contact
        defaultService="AFP Logística"
        title={
          <>
            Coordinemos tu <span className="text-[#18215e]">próximo envío</span>
          </>
        }
        intro="Contanos qué hay que llevar, desde dónde y hacia dónde. Te respondemos con una propuesta a medida en menos de 24 horas hábiles."
        faqs={FAQS_LOGISTICA}
      />
      <Footer />
      <BackToTop />
      <Toaster richColors theme="dark" />
    </main>
  );
}
