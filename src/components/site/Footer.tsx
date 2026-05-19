import { MapPin, Phone, Mail, Clock } from "lucide-react";
import logoWhite from "@/assets/logo-white.png";
import viajesBg from "@/assets/viajes footer.png";

export function Footer() {
  return (
    <footer className="bg-carbon text-white border-t border-white/5 relative overflow-hidden">
      {/* Imagen de fondo "VIAJES" */}
      <div className="absolute inset-x-0 bottom-0 h-[80%] opacity-80 pointer-events-none select-none flex items-end justify-center">
        <img 
          src={viajesBg} 
          alt="" 
          className="w-full h-auto object-cover object-bottom opacity-20"
        />
      </div>

      <div className="container mx-auto px-6 py-16 grid md:grid-cols-4 gap-10 relative z-10">
        <div className="md:col-span-2">
          <img src={logoWhite} alt="AFP Viajes" className="h-10 w-auto mb-5" />
          <p className="text-white/60 text-sm max-w-md leading-relaxed">
            Transporte corporativo 24 horas para las industrias de Zárate y la
            región. Puntualidad, seguridad y continuidad operativa.
          </p>
          <div className="mt-6 rounded-xl overflow-hidden border border-white/10 grayscale opacity-80 hover:opacity-100 transition-opacity">
            <iframe
              title="Ubicación AFP Viajes en Zárate"
              src="https://maps.google.com/maps?q=Bernardo%20de%20Irigoyen%20904,%20Zarate,%20Bs.%20As.&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="200"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="lg:pl-12">
          <h3 className="text-[#18215e] text-xs uppercase tracking-widest font-semibold mb-5">
            Navegación
          </h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li><a href="#quienes-somos" className="hover:text-[#18215e] transition-colors">Quiénes Somos</a></li>
            <li><a href="#pilares" className="hover:text-[#18215e] transition-colors">Pilares</a></li>
            <li><a href="#servicios" className="hover:text-[#18215e] transition-colors">Servicios</a></li>
            <li><a href="#flota" className="hover:text-[#18215e] transition-colors">Flota</a></li>
            <li><a href="#contacto" className="hover:text-[#18215e] transition-colors">Contacto</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[#18215e] text-xs uppercase tracking-widest font-semibold mb-5">
            Contacto
          </h3>
          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-[#18215e] mt-0.5 flex-shrink-0" />
              <span>Bernardo de Irigoyen 904<br />Zárate, Bs. As.</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-[#18215e] flex-shrink-0" />
              <a href="https://wa.me/5491131140816" target="_blank" rel="noreferrer" className="hover:text-[#18215e] transition-colors">
                +54 9 11 3114-0816
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-[#18215e] flex-shrink-0" />
              <a href="mailto:afp_sg@yahoo.com.ar" className="hover:text-[#18215e] transition-colors">
                afp_sg@yahoo.com.ar
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock size={16} className="text-[#18215e] flex-shrink-0" />
              <span>24/7 · 365 días</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 relative z-10">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} AFP Viajes. Todos los derechos reservados.</p>
          <p>Transporte corporativo · Zárate · Buenos Aires</p>
        </div>
      </div>
    </footer>
  );
}
