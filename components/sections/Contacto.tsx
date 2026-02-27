"use client";

import { useState } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";
import { Phone, Mail, MapPin, Send, Facebook } from "lucide-react";

export default function Contacto() {
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.asunto || "Consulta desde el sitio web");
    const body = encodeURIComponent(
      `Nombre: ${form.nombre}\nEmail: ${form.email}\nTeléfono: ${form.telefono}\n\n${form.mensaje}`
    );
    window.location.href = `mailto:info@panificadoramauri.com.ar?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section className="py-24 bg-[#2C1A0E] relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4A017]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D4A017]/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            label="Hablemos"
            title="Contacto"
            subtitle="Estamos para ayudarte. Hacenos tu consulta y te respondemos a la brevedad."
            light
          />
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Form */}
          <AnimatedSection direction="left" className="lg:col-span-3">
            <div className="bg-[#FDF6E3] rounded-3xl p-8">
              {sent ? (
                <div className="text-center py-10">
                  <div className="w-20 h-20 bg-[#D4A017]/10 rounded-full flex items-center justify-center mx-auto mb-5">
                    <Send size={36} className="text-[#D4A017]" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#2C1A0E] mb-2">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="text-[#5C3D1E]">
                    Te contactaremos a la brevedad.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[#5C3D1E] text-sm font-medium mb-1.5">
                        Nombre *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.nombre}
                        onChange={(e) =>
                          setForm({ ...form, nombre: e.target.value })
                        }
                        className="w-full bg-white border border-[#E8D5B0] rounded-xl px-4 py-3 text-[#2C1A0E] text-sm focus:outline-none focus:border-[#D4A017] focus:ring-1 focus:ring-[#D4A017] transition-colors placeholder-[#C4A882]"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label className="block text-[#5C3D1E] text-sm font-medium mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="w-full bg-white border border-[#E8D5B0] rounded-xl px-4 py-3 text-[#2C1A0E] text-sm focus:outline-none focus:border-[#D4A017] focus:ring-1 focus:ring-[#D4A017] transition-colors placeholder-[#C4A882]"
                        placeholder="tu@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[#5C3D1E] text-sm font-medium mb-1.5">
                        Teléfono
                      </label>
                      <input
                        type="tel"
                        value={form.telefono}
                        onChange={(e) =>
                          setForm({ ...form, telefono: e.target.value })
                        }
                        className="w-full bg-white border border-[#E8D5B0] rounded-xl px-4 py-3 text-[#2C1A0E] text-sm focus:outline-none focus:border-[#D4A017] focus:ring-1 focus:ring-[#D4A017] transition-colors placeholder-[#C4A882]"
                        placeholder="0264-..."
                      />
                    </div>
                    <div>
                      <label className="block text-[#5C3D1E] text-sm font-medium mb-1.5">
                        Asunto
                      </label>
                      <select
                        value={form.asunto}
                        onChange={(e) =>
                          setForm({ ...form, asunto: e.target.value })
                        }
                        className="w-full bg-white border border-[#E8D5B0] rounded-xl px-4 py-3 text-[#2C1A0E] text-sm focus:outline-none focus:border-[#D4A017] focus:ring-1 focus:ring-[#D4A017] transition-colors"
                      >
                        <option value="">Seleccionar...</option>
                        <option>Pedido al por mayor</option>
                        <option>Catering / Eventos</option>
                        <option>Delivery</option>
                        <option>Consulta general</option>
                        <option>Distribución</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#5C3D1E] text-sm font-medium mb-1.5">
                      Mensaje *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={form.mensaje}
                      onChange={(e) =>
                        setForm({ ...form, mensaje: e.target.value })
                      }
                      className="w-full bg-white border border-[#E8D5B0] rounded-xl px-4 py-3 text-[#2C1A0E] text-sm focus:outline-none focus:border-[#D4A017] focus:ring-1 focus:ring-[#D4A017] transition-colors resize-none placeholder-[#C4A882]"
                      placeholder="¿En qué podemos ayudarte?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full !py-4 flex items-center justify-center gap-2"
                  >
                    <Send size={16} />
                    Enviar Mensaje
                  </button>
                </form>
              )}
            </div>
          </AnimatedSection>

          {/* Info panel */}
          <AnimatedSection direction="right" delay={0.15} className="lg:col-span-2">
            <div className="space-y-5">
              {/* Contact info card */}
              <div className="bg-white/5 border border-white/10 rounded-3xl p-7">
                <h3 className="font-display text-xl font-semibold text-white mb-6">
                  Información de Contacto
                </h3>
                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#D4A017] rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-white/50 text-xs uppercase tracking-wider mb-0.5">
                        Casa Central
                      </p>
                      <p className="text-white text-sm leading-relaxed">
                        Calle Gral Acha 467 Norte
                        <br />
                        San Juan, Argentina
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#D4A017] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-white/50 text-xs uppercase tracking-wider mb-0.5">
                        Teléfono
                      </p>
                      <a
                        href="tel:4212736"
                        className="text-white hover:text-[#D4A017] text-sm transition-colors block"
                      >
                        4212736
                      </a>
                      <a
                        href="tel:4211132"
                        className="text-white hover:text-[#D4A017] text-sm transition-colors block"
                      >
                        4211132
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#D4A017] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-white/50 text-xs uppercase tracking-wider mb-0.5">
                        Email
                      </p>
                      <a
                        href="mailto:info@panificadoramauri.com.ar"
                        className="text-white hover:text-[#D4A017] text-sm transition-colors break-all"
                      >
                        info@panificadoramauri.com.ar
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Social card */}
              <div className="bg-[#1877F2]/20 border border-[#1877F2]/30 rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 bg-[#1877F2] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Facebook size={22} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium text-sm">
                    Seguinos en Facebook
                  </p>
                  <p className="text-white/60 text-xs">
                    Novedades y promociones
                  </p>
                </div>
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#1877F2] hover:bg-[#1464d2] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  Seguir
                </a>
              </div>

              {/* Distribution note */}
              <div className="bg-[#D4A017]/10 border border-[#D4A017]/20 rounded-2xl p-5">
                <p className="text-[#D4A017] text-xs font-semibold uppercase tracking-wider mb-1">
                  Distribución Nacional
                </p>
                <p className="text-white/70 text-sm">
                  Distribuimos a Córdoba, San Luis, Santiago del Estero y La
                  Rioja. Consultanos por precios mayoristas.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
