import { useRef, useState } from "react";
import { Clock, ShieldCheck, Repeat, UploadCloud, FileText, X, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "./Reveal";
import heroImg from "@/assets/combis-flota.webp";

// Nombre del formulario en Netlify. Tiene que coincidir con public/__forms.html
const FORM_NAME = "trabaja-con-nosotros";
const MAX_MB = 5;
const ACCEPTED = [".pdf", ".doc", ".docx"];

const PUESTOS = [
  "Chofer profesional (combis / autos)",
  "Chofer de logística (utilitario)",
  "Administración",
  "Mantenimiento / taller",
  "Otro",
];

const LICENCIAS = [
  "Sí, categoría D (transporte de pasajeros)",
  "Sí, otra categoría profesional",
  "No tengo licencia profesional",
];

const VALORES = [
  { icon: Clock, title: "Puntualidad", text: "Cada turno arranca a tiempo. Nuestro equipo es el que lo hace posible." },
  { icon: ShieldCheck, title: "Seguridad", text: "Trabajamos con protocolos, unidades mantenidas y personal habilitado." },
  { icon: Repeat, title: "Continuidad", text: "Operamos 24/7 los 365 días para industrias que no se detienen." },
];

export function JobApplication() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const validateFile = (f: File) => {
    const ext = "." + (f.name.split(".").pop() || "").toLowerCase();
    if (!ACCEPTED.includes(ext)) {
      toast.error("Formato no admitido", { description: "Subí tu CV en PDF, DOC o DOCX." });
      return false;
    }
    if (f.size > MAX_MB * 1024 * 1024) {
      toast.error("Archivo muy pesado", { description: `El CV no puede superar los ${MAX_MB} MB.` });
      return false;
    }
    return true;
  };

  const pickFile = (f: File | undefined | null) => {
    if (!f) return;
    if (!validateFile(f)) {
      if (fileInput.current) fileInput.current.value = "";
      return;
    }
    // Sincroniza el archivo con el input real para que viaje en el FormData
    if (fileInput.current) {
      const dt = new DataTransfer();
      dt.items.add(f);
      fileInput.current.files = dt.files;
    }
    setFile(f);
  };

  const clearFile = () => {
    setFile(null);
    if (fileInput.current) fileInput.current.value = "";
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!file) {
      toast.error("Falta tu CV", { description: "Adjuntá tu currículum para enviar la postulación." });
      return;
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData(form);
      // En apps SSR el POST va al archivo estático de detección, no a "/".
      // No se setea Content-Type: el navegador arma el multipart con el archivo.
      const response = await fetch("/__forms.html", { method: "POST", body: formData });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      setSent(true);
      form.reset();
      clearFile();
      toast.success("¡Postulación enviada!", {
        description: "Gracias por tu interés. Si tu perfil coincide con una búsqueda, te contactamos.",
      });
    } catch {
      toast.error("No se pudo enviar", {
        description: "Probá de nuevo en unos minutos o escribinos a afp_sg@yahoo.com.ar.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 select-none">
          <img
            src={heroImg}
            alt="Flota de combis AFP Viajes en la base operativa"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-carbon/85 via-carbon/70 to-carbon" />
        </div>
        <div className="relative z-10 container mx-auto px-6 pt-40 pb-20 md:pt-48 md:pb-28">
          <Reveal>
            <span className="inline-flex border border-white/25 rounded-full px-4 py-2 text-sunset text-xs tracking-[0.3em] uppercase font-semibold">
              Trabajá con nosotros
            </span>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.02] text-white text-balance max-w-3xl">
              Sumate al equipo que{" "}
              <span className="text-sunset">mueve a la industria.</span>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-6 text-white/70 text-lg max-w-2xl">
              Cargá tus datos y tu currículum. Los guardamos para nuestras próximas búsquedas
              de choferes, logística y administración en Zárate y la región.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FORM */}
      <section className="bg-white text-graphite py-20 md:py-28">
        <div className="container mx-auto px-6 grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-14 lg:gap-20">
          <div>
            <Reveal>
              <span className="text-[#18215e] text-xs tracking-[0.3em] uppercase font-semibold">
                Lo que valoramos
              </span>
            </Reveal>
            <Reveal delay={1}>
              <h2 className="mt-4 text-3xl sm:text-4xl font-bold leading-tight text-balance">
                Personas comprometidas con <span className="text-[#18215e]">cada traslado.</span>
              </h2>
            </Reveal>
            <div className="mt-10 space-y-6">
              {VALORES.map((v, i) => (
                <Reveal key={v.title} delay={i + 2}>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                      <v.icon size={22} className="text-[#18215e]" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{v.title}</h3>
                      <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{v.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={5}>
              <div className="mt-10 rounded-xl bg-[#0c0f22] text-white p-6">
                <p className="text-sunset text-xs tracking-[0.3em] uppercase font-semibold">Cómo sigue</p>
                <p className="mt-3 text-white/80 text-sm leading-relaxed">
                  Revisamos cada postulación. Si tu perfil coincide con una búsqueda abierta, te
                  contactamos por teléfono o email para coordinar una entrevista.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={1}>
            {sent ? (
              <div className="rounded-2xl border border-border bg-muted/40 p-10 text-center">
                <CheckCircle2 size={48} className="mx-auto text-[#18215e]" />
                <h2 className="mt-5 text-2xl font-bold">¡Recibimos tu postulación!</h2>
                <p className="mt-3 text-muted-foreground">
                  Gracias por querer sumarte a AFP Viajes. Si tu perfil coincide con una búsqueda, te
                  vamos a contactar.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-8 px-6 py-3 rounded-md font-semibold text-sm border-2 border-[#18215e] text-[#18215e] hover:bg-[#18215e] hover:text-white transition-colors"
                >
                  Enviar otra postulación
                </button>
              </div>
            ) : (
              <form
                name={FORM_NAME}
                method="POST"
                encType="multipart/form-data"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={onSubmit}
                className="rounded-2xl border border-border p-6 sm:p-8 space-y-5"
              >
                <input type="hidden" name="form-name" value={FORM_NAME} />
                <p className="hidden">
                  <label>
                    No completar: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>

                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Nombre y apellido" name="nombre" type="text" autoComplete="name" required />
                  <Field label="Localidad" name="localidad" type="text" autoComplete="address-level2" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Email" name="email" type="email" autoComplete="email" required />
                  <Field label="Teléfono / WhatsApp" name="telefono" type="tel" autoComplete="tel" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Select label="Puesto de interés" name="puesto" options={PUESTOS} required />
                  <Select label="¿Tenés licencia profesional?" name="licencia" options={LICENCIAS} required />
                </div>

                <div>
                  <label htmlFor="mensaje" className={labelCls}>
                    Contanos sobre vos <span className="normal-case tracking-normal font-normal">(opcional)</span>
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={4}
                    maxLength={1000}
                    placeholder="Experiencia, disponibilidad horaria, zona…"
                    className={`${inputCls} resize-none`}
                  />
                </div>

                <div>
                  <span className={labelCls}>Currículum vitae</span>
                  <label
                    htmlFor="cv"
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragging(true);
                    }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragging(false);
                      pickFile(e.dataTransfer.files?.[0]);
                    }}
                    className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-8 text-center cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-[#18215e]/30 ${
                      dragging ? "border-[#18215e] bg-[#18215e]/5" : "border-border bg-muted/40 hover:border-[#18215e]/50"
                    }`}
                  >
                    {file ? (
                      <span className="flex items-center gap-3 text-sm font-semibold text-graphite">
                        <FileText size={20} className="text-[#18215e]" />
                        <span className="break-all">{file.name}</span>
                        <span className="text-muted-foreground font-normal">
                          ({(file.size / 1024 / 1024).toFixed(1)} MB)
                        </span>
                      </span>
                    ) : (
                      <>
                        <UploadCloud size={28} className="text-[#18215e]" />
                        <span className="text-sm font-semibold">Arrastrá tu CV o hacé clic para elegirlo</span>
                        <span className="text-xs text-muted-foreground">PDF, DOC o DOCX · hasta {MAX_MB} MB</span>
                      </>
                    )}
                    <input
                      ref={fileInput}
                      id="cv"
                      name="cv"
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={(e) => pickFile(e.target.files?.[0])}
                      className="sr-only"
                    />
                  </label>
                  {file && (
                    <button
                      type="button"
                      onClick={clearFile}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-graphite"
                    >
                      <X size={14} /> Quitar archivo
                    </button>
                  )}
                </div>

                <label className="flex items-start gap-3 text-sm text-muted-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    name="consentimiento"
                    value="Acepto"
                    required
                    className="mt-0.5 h-4 w-4 accent-[#18215e] flex-shrink-0"
                  />
                  <span>
                    Acepto que AFP Viajes guarde mis datos y mi CV para procesos de selección.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative overflow-hidden w-full sm:w-auto px-8 py-4 rounded-md font-bold text-sm border-2 border-[#18215e] text-[#18215e] hover:text-white transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <span className="absolute inset-0 bg-[#18215e] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                  <span className="relative">{isSubmitting ? "Enviando..." : "Enviar postulación →"}</span>
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}

const labelCls = "block text-xs uppercase tracking-widest font-semibold text-muted-foreground mb-2";
const inputCls =
  "w-full px-4 py-3 bg-muted/50 border border-border rounded-md focus:border-[#18215e] focus:ring-2 focus:ring-[#18215e]/20 outline-none transition-all";

function Field({
  label,
  name,
  type,
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelCls}>
        {label}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        maxLength={255}
        className={inputCls}
      />
    </div>
  );
}

function Select({
  label,
  name,
  options,
  required,
}: {
  label: string;
  name: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className={labelCls}>
        {label}
      </label>
      <select id={name} name={name} required={required} defaultValue="" className={`${inputCls} appearance-none`}>
        <option value="" disabled>
          Elegí una opción
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
