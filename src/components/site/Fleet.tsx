import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { Reveal } from "./Reveal";
import combisImg from "@/assets/combis-flota.webp";
import cronosImg from "@/assets/cronos-flota.webp";

const TABS = [
  {
    id: "combis",
    label: "Combis Ejecutivas",
    image: combisImg,
    alt: "Flota de combis Mercedes-Benz Sprinter de AFP Viajes",
    title: "Combis de 17 y 19 asientos",
    text: "Equipadas para el máximo confort. Unidades modernas habilitadas para ingreso a plantas industriales y con mantenimiento preventivo permanente.",
    specs: ["17 y 19 asientos", "Aire acondicionado", "Habilitación industrial", "GPS y monitoreo", "Cinturones en todos los asientos"],
  },
  {
    id: "autos",
    label: "Autos Corporativos",
    image: cronosImg,
    alt: "Flota de autos corporativos Fiat Cronos AFP Viajes",
    title: "Autos ejecutivos en excelente estado",
    text: "Unidades corporativas para traslados directos y servicios premium, con mantenimiento preventivo permanente y choferes habilitados.",
    specs: ["Modelos recientes", "Interior premium", "Mantenimiento permanente", "Choferes profesionales", "Servicio puerta a puerta"],
  },
];

export function Fleet() {
  const [active, setActive] = useState(TABS[0].id);
  const current = TABS.find((t) => t.id === active)!;

  return (
    <section id="flota" className="bg-graphite text-white py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <Reveal>
            <span className="text-sunset text-xs tracking-[0.3em] uppercase font-semibold">
              Nuestra Flota
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Unidades modernas,{" "}
              <span className="text-sunset">listas para operar</span>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <div className="inline-flex p-1.5 bg-carbon rounded-full border border-white/10 mb-10">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`relative px-6 py-3 text-sm font-semibold rounded-full transition-colors ${
                  active === t.id ? "text-carbon" : "text-white/70 hover:text-white"
                }`}
              >
                {active === t.id && (
                  <motion.span
                    layoutId="tab-pill"
                    className="absolute inset-0 bg-sunset rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{t.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="grid lg:grid-cols-5 gap-8 items-center"
            >
              <div className="lg:col-span-3 relative rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={current.image}
                  alt={current.alt}
                  loading="lazy"
                  className="w-full h-[300px] sm:h-[400px] lg:h-[520px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-carbon/40 to-transparent" />
              </div>

              <div className="lg:col-span-2">
                <h3 className="text-3xl md:text-4xl font-bold">{current.title}</h3>
                <p className="mt-4 text-white/75 leading-relaxed">{current.text}</p>
                <ul className="mt-8 space-y-3">
                  {current.specs.map((s) => (
                    <li key={s} className="flex items-start gap-3 text-white/85">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-sunset/20 flex items-center justify-center flex-shrink-0">
                        <Check size={12} className="text-sunset" />
                      </span>
                      <span className="text-sm">{s}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 mt-8 bg-sunset text-carbon px-6 py-3 rounded-md font-semibold text-sm hover:brightness-110 transition-all"
                >
                  Cotizar esta flota →
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
