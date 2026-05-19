import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import flotaImg from "@/assets/cronos combi flota con logo.webp";

export function About() {
  return (
    <section id="quienes-somos" className="bg-graphite text-white py-24 md:py-32">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <Reveal>
            <span className="text-sunset text-xs tracking-[0.3em] uppercase font-semibold">
              Quiénes Somos
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Respaldamos el movimiento de las{" "}
              <span className="text-sunset">grandes industrias</span>
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-8 text-lg text-white/70 leading-relaxed">
              AFP Viajes es una empresa de transporte empresarial con años de
              experiencia trasladando al personal de las industrias más exigentes
              de la región. No somos un servicio de remís.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <p className="mt-4 text-lg text-white/70 leading-relaxed">
              Somos un <span className="text-white font-semibold">socio logístico</span>{" "}
              que entiende la operación continua: cada turno cuenta, cada minuto
              importa. Operamos las 24 horas, los 365 días del año.
            </p>
          </Reveal>

          <Reveal delay={4}>
            <div className="mt-10 grid grid-cols-3 gap-6">
              {[
                { n: "24/7", l: "Operación continua" },
                { n: "+15", l: "Años de ruta" },
                { n: "365", l: "Días al año" },
              ].map((s) => (
                <div key={s.l} className="border-l-2 border-sunset pl-4">
                  <div className="text-3xl md:text-4xl font-bold text-white">{s.n}</div>
                  <div className="text-xs text-white/60 mt-1 uppercase tracking-wider">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-to-tr from-sunset/20 to-navy/40 blur-2xl rounded-3xl" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10">
            <img
              src={flotaImg}
              alt="Flota de combis AFP Viajes en galpón industrial"
              className="w-full h-[320px] sm:h-[420px] lg:h-[520px] object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <div className="text-xs uppercase tracking-widest text-sunset mb-1">Base operativa</div>
              <div className="text-2xl font-bold">Zárate · Buenos Aires</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
