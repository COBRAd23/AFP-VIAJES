import { Users, MapPin, Zap, Star } from "lucide-react";
import { Reveal } from "./Reveal";
import flotaImg from "@/assets/ciudad.webp";
import cronoImg from "@/assets/crono-uno.webp";

export function Services() {
  return (
    <section id="servicios" className="bg-carbon text-white py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <Reveal>
            <span className="text-[#18215e] text-xs tracking-[0.3em] uppercase font-semibold">
              Servicios
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
              Soluciones de transporte para{" "}
              <span className="text-[#18215e]">cada operación</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {/* Module 1 - Traslado de Personal (large) */}
          <Reveal delay={1} className="md:col-span-4 md:row-span-2">
            <article className="group relative overflow-hidden rounded-2xl h-full min-h-[420px] border border-white/10">
              <img
                src={flotaImg}
                alt="Flota de combis para traslado de personal"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/70 to-carbon/20" />
              <div className="relative h-full flex flex-col justify-end p-8 md:p-10">
                <Users className="text-[#18215e] mb-4" size={32} />
                <h3 className="text-3xl md:text-4xl font-bold">Traslado de Personal</h3>
                <p className="mt-3 text-white/75 max-w-xl">
                  Rutas dedicadas para el cambio de turno. Combis modernas habilitadas
                  para ingreso a plantas industriales, con cobertura zonal completa.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Module 2 - Puerta a puerta */}
          <Reveal delay={2} className="md:col-span-2">
            <article className="group h-full p-8 rounded-2xl bg-graphite border border-white/10 hover:border-[#18215e]/40 transition-all">
              <MapPin className="text-[#18215e] mb-4 group-hover:scale-110 transition-transform" size={28} />
              <h3 className="text-2xl font-bold">Buenas Rutas</h3>
              <p className="mt-3 text-white/70 text-sm leading-relaxed">
                Logística domicilio-planta para personal jerárquico, técnicos y
                visitas operativas.
              </p>
            </article>
          </Reveal>

          {/* Module 3 - Refuerzos operativos */}
          <Reveal delay={3} className="md:col-span-2">
            <article className="group h-full p-8 rounded-2xl bg-[#18215e] text-white hover:brightness-105 transition-all">
              <Zap className="mb-4 group-hover:rotate-12 transition-transform" size={28} />
              <h3 className="text-2xl font-bold">Refuerzos Operativos</h3>
              <p className="mt-3 text-white/80 text-sm leading-relaxed font-medium">
                Activación inmediata ante picos, paradas técnicas o contingencias.
                Disponibilidad 24/7.
              </p>
            </article>
          </Reveal>

          {/* Module 4 - Servicios especiales (large) */}
          <Reveal delay={2} className="md:col-span-6">
            <article className="group relative overflow-hidden rounded-2xl border border-white/10 min-h-[340px]">
              <img
                src={cronoImg}
                alt="Auto ejecutivo AFP Viajes para servicios especiales"
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-carbon via-carbon/70 to-carbon/10" />
              <div className="relative h-full flex flex-col justify-center p-8 md:p-12 max-w-2xl">
                <Star className="text-[#18215e] mb-4" size={32} />
                <div className="text-xs uppercase tracking-widest text-[#18215e] mb-2 font-semibold">
                  Premium · Ejecutivo
                </div>
                <h3 className="text-3xl md:text-5xl font-bold leading-tight">
                  Servicios Especiales
                </h3>
                <p className="mt-4 text-white/80 text-lg max-w-lg">
                  Traslados ejecutivos, recepciones aeroportuarias y eventos
                  corporativos. Discreción, confort y puntualidad de alto estándar.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
