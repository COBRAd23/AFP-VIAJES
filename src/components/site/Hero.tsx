import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/combi-hero.webp";

export function Hero() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-dvh flex flex-col overflow-hidden"
    >
      <div className="absolute inset-0 select-none">
        <img
          src={heroImg}
          alt="Combi corporativa AFP Viajes recorriendo la ruta al atardecer"
          className="w-full h-full object-cover"
          loading="eager"
        />
        
        {/* Haces de luces de los faros con opacidad controlada por React */}
        <svg
          viewBox="0 0 1682 935"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        >
          <defs>
            {/* Brillo central del faro */}
            <radialGradient id="bulb-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="30%" stopColor="#fffae6" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#ffbb33" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ffbb33" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Destello de faros minimalista y elegante */}
          <g className={`transition-opacity duration-300 ease-in-out ${isHovered ? 'opacity-100 animate-headlight-flash' : 'opacity-0'}`}>
            {/* Destello de lente faro izquierdo (nuestro izquierdo) */}
            <circle cx="930" cy="545" r="45" fill="url(#bulb-glow)" />
            <circle cx="930" cy="545" r="8" fill="#ffffff" />

            {/* Destello de lente faro derecho (nuestro derecho, calibrado a la perfección) */}
            <circle cx="1255" cy="538" r="40" fill="url(#bulb-glow)" />
            <circle cx="1255" cy="538" r="6" fill="#ffffff" />
          </g>
        </svg>

        {/* Zona interactiva invisible de hover exclusivamente sobre la camioneta (evita solapamiento con botones y texto) */}
        <div
          className="absolute top-[8%] bottom-[28%] right-0 w-full lg:w-[56%] z-20 cursor-pointer pointer-events-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-carbon/70 via-carbon/40 to-carbon/90" />
      </div>

      <div className="relative z-10 container mx-auto px-6 w-full flex flex-col flex-1 pt-32 pb-28 md:pb-32 justify-end">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end w-full">
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-block text-xs tracking-[0.3em] uppercase text-[#18215e] font-semibold px-4 py-2 border border-[#18215e] bg-white/50 backdrop-blur-sm rounded-full"
            >
              Transporte Corporativo · 24/7
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] font-bold leading-[0.95]"
            >
              El personal de<br />
              tu empresa <span className="text-sunset">llega.<br />
              Siempre.</span>
            </motion.h1>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="text-lg md:text-xl text-white/80 text-balance"
            >
              Transporte corporativo 24 horas para industrias de operación continua.
              Puntualidad, seguridad y logística a medida en Zárate y la región.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-4 justify-start items-start sm:items-center"
            >
              <a
                href="#contacto"
                className="group inline-flex items-center gap-3 bg-[#18215e] text-white px-8 py-4 rounded-md font-bold text-base hover:brightness-110 transition-all animate-pulse-glow-blue"
              >
                Cotizar Servicio Corporativo
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </a>
              <a
                href="#servicios"
                className="text-white/90 hover:text-[#18215e] transition-colors px-6 py-4 text-sm font-medium"
              >
                Ver servicios →
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-xs tracking-widest uppercase"
        >
          <div className="flex flex-col items-center gap-2">
            <span>Scroll</span>
            <div className="w-px h-10 bg-gradient-to-b from-[#18215e] to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
