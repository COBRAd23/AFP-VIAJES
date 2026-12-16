import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import logoWhite from "@/assets/logo-white.png";
import logoLogisticaWhite from "@/assets/logo-logistica-white.png";

const NAV = [
  { href: "/#quienes-somos", label: "Quiénes Somos" },
  { href: "/#pilares", label: "Pilares" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/logistica", label: "Logística" },
  { href: "/#flota", label: "Flota" },
  { href: "/#clientes", label: "Clientes" },
  { href: "/#contacto", label: "Contacto" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname }).replace(/\/$/, "");
  const onJobs = pathname === "/trabaja-con-nosotros";
  const onLogistica = pathname === "/logistica";

  // En la página de logística el botón de cotizar baja al formulario de esa misma página
  const cotizarHref = onLogistica ? "/logistica#contacto" : "/#contacto";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        // En logística el hero tiene un panel claro: el header va siempre con fondo oscuro
        scrolled || onLogistica
          ? "bg-graphite/95 backdrop-blur-md border-b border-white/5 py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* El logo siempre vuelve al inicio de la home, también desde Logística */}
        <a
          href="/#hero"
          className="flex items-center"
          aria-label={onLogistica ? "AFP Logística - Volver al inicio" : "AFP Viajes - Inicio"}
          title="Volver al inicio"
        >
          <img
            src={onLogistica ? logoLogisticaWhite : logoWhite}
            alt={onLogistica ? "AFP Logística" : "AFP Viajes"}
            className={`transition-all duration-500 ${scrolled ? "h-9" : "h-12"} w-auto`}
          />
        </a>

        <nav className="hidden xl:flex items-center gap-6" aria-label="Navegación principal">
          {NAV.map((n) => {
            const active = n.href === "/logistica" && onLogistica;
            return (
              <a
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-medium transition-colors whitespace-nowrap ${
                  active ? "text-sunset" : "text-white/80 hover:text-[#18215e]"
                }`}
              >
                {n.label}
              </a>
            );
          })}
          <Link
            to="/trabaja-con-nosotros"
            aria-current={onJobs ? "page" : undefined}
            className={`px-5 py-2.5 rounded-md font-semibold text-sm border transition-colors whitespace-nowrap ${
              onJobs
                ? "border-sunset text-sunset"
                : "border-white/30 text-white hover:border-sunset hover:text-sunset"
            }`}
          >
            Trabajá con nosotros
          </Link>
          <a
            href={cotizarHref}
            className="bg-[#18215e] text-white px-5 py-2.5 rounded-md font-semibold text-sm hover:brightness-110 transition-all hover:shadow-glow whitespace-nowrap"
          >
            Cotizar Servicio
          </a>
        </nav>

        <button
          className="xl:hidden text-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="xl:hidden bg-graphite border-t border-white/5">
          <nav className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {NAV.map((n) => {
              const active = n.href === "/logistica" && onLogistica;
              return (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`py-2 border-b border-white/5 ${active ? "text-sunset" : "text-white/90"}`}
                >
                  {n.label}
                </a>
              );
            })}
            <Link
              to="/trabaja-con-nosotros"
              onClick={() => setOpen(false)}
              className="border border-white/30 text-white px-5 py-3 rounded-md font-semibold text-center mt-2"
            >
              Trabajá con nosotros
            </Link>
            <a
              href={cotizarHref}
              onClick={() => setOpen(false)}
              className="bg-[#18215e] text-white px-5 py-3 rounded-md font-semibold text-center"
            >
              Cotizar Servicio
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
