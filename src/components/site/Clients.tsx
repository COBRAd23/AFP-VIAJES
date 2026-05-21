import { Reveal } from "./Reveal";

const CLIENTS = [
  "Termoeléctrica Manuel Belgrano",
  "SCC Power",
  "Bunge",
  "Terminal Zárate",
  "Masterclean",
  "Nucleoeléctrica Argentina",
  "Deka Ingenieria",
  "Inmantec",
  "Vialco",
  "Electroingenieria S.A.",
  "B y V Aislaciones S.R.L",
];

export function Clients() {
  const loop = [...CLIENTS, ...CLIENTS];

  return (
    <section id="clientes" className="bg-carbon text-white py-24 md:py-28 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 text-center">
        <Reveal>
          <span className="text-[#18215e] text-xs tracking-[0.3em] uppercase font-semibold">
            Clientes
          </span>
        </Reveal>
        <Reveal delay={1}>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold text-balance max-w-3xl mx-auto">
            Confían en nosotros las industrias que{" "}
            <span className="text-[#18215e]">no pueden detenerse</span>
          </h2>
        </Reveal>
      </div>

      <div className="marquee-paused relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-carbon to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-carbon to-transparent z-10 pointer-events-none" />

        <div className="flex w-max animate-marquee">
          {loop.map((c, i) => (
            <div
              key={i}
              className="flex items-center justify-center px-12 py-8 min-w-[280px] group"
            >
              <span className="text-2xl md:text-3xl font-bold text-white/40 grayscale group-hover:grayscale-0 group-hover:text-[#18215e] group-hover:scale-110 transition-all duration-500 whitespace-nowrap tracking-tight">
                {c}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
