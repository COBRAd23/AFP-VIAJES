import { Clock, ShieldCheck, Infinity as InfinityIcon } from "lucide-react";
import { Reveal } from "./Reveal";

const PILLARS = [
  {
    icon: Clock,
    title: "Puntualidad",
    sub: "Coordinación milimétrica",
    text: "Cada turno arranca a tiempo. Sincronizamos rutas con los relojes operativos de cada planta para que el cambio de guardia nunca se detenga.",
  },
  {
    icon: ShieldCheck,
    title: "Seguridad",
    sub: "Estándares industriales",
    text: "Choferes habilitados, unidades con mantenimiento preventivo permanente y protocolos de ingreso a planta. Cumplimos cada requisito SHE.",
  },
  {
    icon: InfinityIcon,
    title: "Continuidad",
    sub: "Cobertura ininterrumpida",
    text: "24 horas, 365 días. Plan de contingencia, refuerzos operativos y flota de respaldo: tu operación no se detiene por logística.",
  },
];

export function Pillars() {
  return (
    <section id="pilares" className="bg-white text-graphite py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl">
          <Reveal>
            <span className="text-[#18215e] text-xs tracking-[0.3em] uppercase font-semibold">
              Propuesta de Valor
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Tres pilares que sostienen{" "}
              <span className="text-[#18215e]">cada traslado</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i + 1}>
              <article className="group h-full p-8 rounded-2xl border border-border bg-white hover:bg-graphite hover:text-white hover:-translate-y-2 hover:shadow-elevated transition-all duration-500 cursor-default">
                <div className="w-14 h-14 rounded-xl bg-[#18215e]/10 group-hover:bg-white/10 flex items-center justify-center mb-6 transition-colors">
                  <p.icon className="text-[#18215e] group-hover:text-white group-hover:scale-110 transition-all duration-500" size={26} />
                </div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground group-hover:text-white/60 mb-2 transition-colors">
                  {p.sub}
                </div>
                <h3 className="text-3xl font-bold group-hover:text-white transition-colors">
                  {p.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground group-hover:text-white/70 transition-colors">
                  {p.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
