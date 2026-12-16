import { MapPin, Mail, Clock } from "lucide-react";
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
          <h3 className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-5">
            Navegación
          </h3>
          <ul className="space-y-3 text-sm text-white/70">
            <li><a href="/#quienes-somos" className="hover:text-white transition-colors">Quiénes Somos</a></li>
            <li><a href="/#pilares" className="hover:text-white transition-colors">Pilares</a></li>
            <li><a href="/#servicios" className="hover:text-white transition-colors">Servicios</a></li>
            <li><a href="/logistica" className="hover:text-white transition-colors">AFP Logística</a></li>
            <li><a href="/#flota" className="hover:text-white transition-colors">Flota</a></li>
            <li><a href="/#contacto" className="hover:text-white transition-colors">Contacto</a></li>
            <li><a href="/trabaja-con-nosotros" className="hover:text-white transition-colors">Trabajá con nosotros</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-5">
            Contacto
          </h3>
          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="text-white/40 mt-0.5 flex-shrink-0" />
              <span>Bernardo de Irigoyen 904<br />Zárate, Bs. As.</span>
            </li>
            <li className="flex items-center gap-3">
              {/* WhatsApp icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-white/40 flex-shrink-0">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.528 5.855L.057 23.886a.5.5 0 0 0 .611.61l6.089-1.464A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.006-1.368l-.36-.214-3.716.894.924-3.638-.234-.374A9.818 9.818 0 1 1 12 21.818z"/>
              </svg>
              <a href="https://wa.me/5491131140816" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                +54 9 11 3114-0816
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-white/40 flex-shrink-0" />
              <a href="mailto:afp_sg@yahoo.com.ar" className="hover:text-white transition-colors">
                afp_sg@yahoo.com.ar
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock size={16} className="text-white/40 flex-shrink-0" />
              <span>24/7 · 365 días</span>
            </li>
          </ul>

          {/* Redes sociales */}
          <div className="flex items-center gap-4 mt-6">
            <a
              href="https://www.instagram.com/afpviajes/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram AFP Viajes"
              className="text-white/40 hover:text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a
              href="https://www.facebook.com/share/14dwtDF6EUu/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook AFP Viajes"
              className="text-white/40 hover:text-white transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>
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
