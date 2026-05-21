import { Reveal } from "./Reveal";

import mbelgranoLogo from "@/assets/img clients/mbelgrano.png";
import sccLogo from "@/assets/img clients/scc.png";
import bungeLogo from "@/assets/img clients/bunge.png";
import terminalzLogo from "@/assets/img clients/terminalz.png";
import cleanLogo from "@/assets/img clients/clean.png";
import nucleoLogo from "@/assets/img clients/Nucleo.png";
import dekaLogo from "@/assets/img clients/deka.png";
import inmanLogo from "@/assets/img clients/inman.png";
import vialcoLogo from "@/assets/img clients/vialco.png";
import eleingenieriaLogo from "@/assets/img clients/eleingenieria.png";
import byvLogo from "@/assets/img clients/byv.png";
import qualitaLogo from "@/assets/img clients/qualita.png";

const CLIENTS = [
  { name: "Termoeléctrica Manuel Belgrano", logo: mbelgranoLogo },
  { name: "SCC Power", logo: sccLogo },
  { name: "Bunge", logo: bungeLogo },
  { name: "Terminal Zárate", logo: terminalzLogo },
  { name: "Masterclean", logo: cleanLogo },
  { name: "Nucleoeléctrica Argentina", logo: nucleoLogo },
  { name: "Deka Ingenieria", logo: dekaLogo },
  { name: "Inmantec", logo: inmanLogo },
  { name: "Vialco", logo: vialcoLogo },
  { name: "Electroingenieria S.A.", logo: eleingenieriaLogo },
  { name: "B y V Aislaciones S.R.L", logo: byvLogo },
  { name: "Qualita", logo: qualitaLogo },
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
              className="flex flex-col items-center justify-center px-10 py-6 min-w-[240px] md:min-w-[280px] group cursor-pointer"
            >
              <div className="flex flex-col items-center gap-3 transition-all duration-500 group-hover:scale-105">
                <div className="h-16 flex items-center justify-center">
                  <img
                    src={c.logo}
                    alt={c.name}
                    className="client-logo max-h-12 w-auto object-contain"
                  />
                </div>
                <span className="text-sm md:text-base font-semibold text-white/40 group-hover:text-[#18215e] transition-colors duration-500 text-center whitespace-nowrap tracking-wide">
                  {c.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
