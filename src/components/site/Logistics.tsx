import {
  Package,
  Factory,
  Wrench,
  Zap,
  Route,
  Briefcase,
  Warehouse,
  ArrowRight,
} from "lucide-react";
import { Reveal } from "./Reveal";
import partnerImg from "@/assets/partner-logistica.webp";

// WhatsApp de AFP Logística
const WA_LOGISTICA = "https://wa.me/5493487685812";

const SPECS = [
  { label: "Volumen útil", value: "3,9 m³" },
  { label: "Capacidad de carga", value: "865 kg" },
  { label: "Tipo de unidad", value: "Utilitario" },
];

const CARGAS = [
  {
    icon: Package,
    title: "Paquetería y cargas empresariales",
    text: "Documentación, mercadería, insumos, muestras, uniformes y material promocional.",
  },
  {
    icon: Factory,
    title: "Logística industrial",
    text: "Materiales, componentes e insumos entre plantas, depósitos y centros operativos.",
  },
  {
    icon: Wrench,
    title: "Repuestos, herramientas e insumos",
    text: "Materiales eléctricos y elementos para mantenimiento y producción.",
  },
  {
    icon: Zap,
    title: "Envíos urgentes",
    text: "Entregas directas de repuestos críticos, documentación y materiales prioritarios.",
  },
  {
    icon: Route,
    title: "Retiros y distribución",
    text: "Retiros de compras y proveedores, entregas programadas y distribución a múltiples destinos.",
  },
  {
    icon: Briefcase,
    title: "Servicios para empresas",
    text: "Obras, mantenimiento, servicios técnicos, eventos, exposiciones y acciones comerciales.",
  },
];

const RECORRIDO = [
  { icon: Factory, label: "Planta" },
  { icon: Warehouse, label: "Depósito" },
  { icon: Wrench, label: "Proveedor" },
  { icon: Factory, label: "Planta" },
];

const TAREAS = [
  "Retiro de materiales",
  "Entrega de insumos",
  "Movimiento de componentes",
  "Repuestos",
  "Herramientas",
  "Documentación",
];

const MODALIDADES = [
  { title: "Punto a punto", text: "Origen → destino, directo." },
  { title: "Express prioritario", text: "Para envíos que requieren atención inmediata." },
  { title: "Programado", text: "Traslados coordinados según frecuencia y necesidad." },
  { title: "Ruta de distribución", text: "Múltiples destinos dentro de un mismo recorrido." },
  { title: "Recorrido fijo", text: "Circuitos definidos y recurrentes." },
  { title: "Unidad dedicada", text: "Una unidad asignada exclusivamente a la operación." },
  { title: "Media jornada / Jornada completa", text: "Disponibilidad de la unidad durante el período requerido." },
  { title: "Abono mensual", text: "Una solución logística continua para empresas." },
  { title: "Media y larga distancia", text: "Traslados fuera del circuito habitual." },
];

export function Logistics() {
  return (
    <>
      {/* HERO: texto sobre azul institucional + la Partner en panel claro */}
      {/* El fondo se parte al 50% en pantallas grandes; el contenido queda dentro del container,
          así título e imagen quedan alineados en cualquier ancho de pantalla */}
      <section
        id="hero"
        className="relative text-white overflow-hidden bg-[#0c0f22] lg:bg-[linear-gradient(90deg,#0c0f22_50%,#f3f4f6_50%)]"
      >
        <div className="container mx-auto px-6 grid lg:grid-cols-2 items-center lg:min-h-[min(100dvh,880px)]">
          <div className="relative z-10 flex flex-col pt-36 pb-16 lg:py-28 lg:pr-12">
            <Reveal>
              <span className="inline-flex border border-white/25 rounded-full px-4 py-2 text-sunset text-xs tracking-[0.3em] uppercase font-semibold">
                AFP Logística · Transporte liviano
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h1 className="mt-6 text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.02] text-balance">
                Llevamos tu carga a destino. <span className="text-sunset">Siempre.</span>
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-6 text-white/70 text-lg max-w-xl">
                Transporte liviano para empresas, industrias, comercios y profesionales. Desde un
                traslado puntual hasta recorridos programados o unidades dedicadas, adaptamos cada
                servicio a tu operación.
              </p>
            </Reveal>
            <Reveal delay={3}>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#contacto"
                  className="inline-flex items-center gap-2 bg-[#18215e] text-white px-7 py-4 rounded-md font-semibold hover:brightness-125 transition-all hover:shadow-glow"
                >
                  Cotizar envío <ArrowRight size={18} />
                </a>
                <a
                  href={WA_LOGISTICA}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-4 rounded-md font-semibold hover:border-sunset hover:text-sunset transition-colors"
                >
                  WhatsApp +54 9 3487 68-5812
                </a>
              </div>
            </Reveal>
          </div>

          <div className="relative bg-[#f3f4f6] lg:bg-transparent text-graphite flex flex-col justify-center -mx-6 px-6 lg:mx-0 lg:pl-12 lg:pr-0 py-14 lg:py-28">
            <Reveal>
              <img
                src={partnerImg}
                alt="Peugeot Partner de AFP Logística"
                className="w-full max-w-[720px] mx-auto h-auto mix-blend-multiply"
                loading="eager"
              />
            </Reveal>
            <Reveal delay={1}>
              <div className="mt-6 max-w-[720px] mx-auto w-full">
                <p className="text-[#18215e] text-xs tracking-[0.3em] uppercase font-semibold">
                  Nuestra unidad
                </p>
                <p className="mt-2 font-display text-2xl font-bold">Peugeot Partner 1.6 HDi 92</p>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {SPECS.map((s) => (
                    <div key={s.label} className="bg-white rounded-lg border-t-2 border-sunset px-4 py-3">
                      <p className="text-[11px] uppercase tracking-widest font-semibold text-muted-foreground">
                        {s.label}
                      </p>
                      <p className="mt-1 font-display text-xl sm:text-2xl font-extrabold">{s.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* QUÉ TRANSPORTAMOS */}
      <section id="que-transportamos" className="bg-white text-graphite py-24 md:py-32">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-10 items-end">
            <div>
              <Reveal>
                <span className="text-[#18215e] text-xs tracking-[0.3em] uppercase font-semibold">
                  ¿Qué transportamos?
                </span>
              </Reveal>
              <Reveal delay={1}>
                <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-balance">
                  Lo que tu empresa necesita mover, <span className="text-[#18215e]">cuando lo necesita.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={2}>
              <div className="rounded-xl bg-[#0c0f22] text-white p-6 md:p-8">
                <p className="text-sunset text-xs tracking-[0.3em] uppercase font-semibold">Nuestro objetivo</p>
                <p className="mt-3 font-display text-lg md:text-xl font-bold leading-snug">
                  Resolver cada traslado de manera ágil, segura y eficiente, acompañando las necesidades
                  logísticas de cada cliente.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CARGAS.map((c, i) => (
              <Reveal key={c.title} delay={i}>
                <div className="h-full rounded-2xl border border-border p-7 hover:border-[#18215e]/40 hover:shadow-elevated transition-all duration-500">
                  <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
                    <c.icon size={22} className="text-[#18215e]" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold">{c.title}</h3>
                  <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LOGÍSTICA INDUSTRIAL */}
      <section id="logistica-industrial" className="bg-carbon text-white py-24 md:py-32">
        <div className="container mx-auto px-6">
          <Reveal>
            <span className="text-sunset text-xs tracking-[0.3em] uppercase font-semibold">
              Logística industrial
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-balance max-w-3xl">
              Conectamos los puntos que hacen funcionar <span className="text-sunset">una operación.</span>
            </h2>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-5 text-white/60 text-lg max-w-2xl">
              Trasladamos materiales, insumos, repuestos y documentación entre los distintos puntos de una
              operación.
            </p>
          </Reveal>

          <Reveal delay={3}>
            <div className="mt-16 flex items-start" role="list" aria-label="Recorrido de la operación">
              {RECORRIDO.map((n, i) => (
                <div key={i} className="contents">
                  <div role="listitem" className="flex flex-col items-center gap-3 flex-none w-20 sm:w-28">
                    <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-2xl bg-graphite border border-white/10 flex items-center justify-center">
                      <n.icon className="text-sunset w-6 h-6 sm:w-8 sm:h-8" />
                    </div>
                    <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-semibold text-white/70">
                      {n.label}
                    </span>
                  </div>
                  {i < RECORRIDO.length - 1 && (
                    <div aria-hidden="true" className="flex-1 border-t-2 border-dashed border-sunset/70 mt-7 sm:mt-10" />
                  )}
                </div>
              ))}
            </div>
          </Reveal>

          <div className="mt-14 flex flex-wrap gap-3">
            {TAREAS.map((t, i) => (
              <Reveal key={t} delay={i}>
                <span className="inline-flex px-4 py-2 rounded-full border border-white/15 text-sm text-white/80">
                  {t}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MODALIDADES */}
      <section id="modalidades" className="bg-[#0c0f22] text-white py-24 md:py-32">
        <div className="container mx-auto px-6 grid lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] gap-12">
          <div>
            <Reveal>
              <span className="text-sunset text-xs tracking-[0.3em] uppercase font-semibold">
                Modalidades de servicio
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-balance">
                Una modalidad para <span className="text-sunset">cada necesidad.</span>
              </h2>
            </Reveal>
            <Reveal delay={2}>
              <p className="mt-5 text-white/60 text-lg">
                Desde un envío puntual hasta una operación recurrente: elegí cómo trabajamos juntos.
              </p>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {MODALIDADES.map((m, i) => (
              <Reveal key={m.title} delay={i % 3}>
                <div className="h-full rounded-xl bg-white/[0.04] border border-white/10 p-6 hover:border-sunset/50 transition-colors">
                  <span className="font-display text-sunset font-extrabold">{i + 1}</span>
                  <h3 className="mt-3 text-lg font-bold leading-snug">{m.title}</h3>
                  <p className="mt-2 text-white/60 text-sm leading-relaxed">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
