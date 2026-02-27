"use client";

import { useState } from "react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";
import { BRANCHES } from "@/lib/data";
import { MapPin, Phone, Star, ExternalLink } from "lucide-react";

export default function Sucursales() {
  const [activeId, setActiveId] = useState(BRANCHES[0].id);
  const activeBranch = BRANCHES.find((b) => b.id === activeId) ?? BRANCHES[0];

  const mapSrc = `https://maps.google.com/maps?q=${activeBranch.mapQuery}&output=embed&hl=es`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${activeBranch.mapQuery}`;

  return (
    <section className="py-24 bg-[#FDF6E3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            label="Dónde encontrarnos"
            title="Nuestras Sucursales"
            subtitle="Presentes en San Juan y Mendoza. Visitanos en la sucursal más cercana a vos."
          />
        </AnimatedSection>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Branch list */}
          <div className="lg:col-span-2 space-y-3">
            {BRANCHES.map((branch, idx) => (
              <AnimatedSection key={branch.id} delay={idx * 0.07} direction="left">
                <button
                  onClick={() => setActiveId(branch.id)}
                  className={`w-full text-left rounded-2xl p-5 border transition-all duration-200 ${
                    activeId === branch.id
                      ? "bg-white border-[#D4A017] shadow-lg shadow-[#D4A017]/10"
                      : "bg-white/60 border-[#E8D5B0] hover:bg-white hover:border-[#D4A017]/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {branch.isPrincipal && (
                          <Star
                            size={14}
                            className="text-[#D4A017] flex-shrink-0 fill-[#D4A017]"
                          />
                        )}
                        <h3
                          className={`font-display font-semibold text-base leading-tight ${
                            activeId === branch.id
                              ? "text-[#D4A017]"
                              : "text-[#2C1A0E]"
                          }`}
                        >
                          {branch.name}
                        </h3>
                      </div>
                      <div className="flex items-start gap-1.5 text-[#8A6645] text-sm">
                        <MapPin size={13} className="mt-0.5 flex-shrink-0" />
                        <span>{branch.address}</span>
                      </div>
                      <p className="text-[#8A6645] text-xs mt-0.5 ml-5">
                        {branch.city}
                      </p>
                    </div>
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                        activeId === branch.id ? "bg-[#D4A017]" : "bg-[#E8D5B0]"
                      }`}
                    />
                  </div>

                  {/* Phones – only show when active */}
                  {activeId === branch.id && (
                    <div className="mt-3 pt-3 border-t border-[#E8D5B0] flex flex-wrap gap-2">
                      {branch.phone.map((tel) => (
                        <a
                          key={tel}
                          href={`tel:${tel}`}
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center gap-1.5 text-sm text-[#D4A017] font-medium hover:underline"
                        >
                          <Phone size={13} />
                          {tel}
                        </a>
                      ))}
                    </div>
                  )}
                </button>
              </AnimatedSection>
            ))}
          </div>

          {/* Map */}
          <AnimatedSection
            direction="right"
            delay={0.1}
            className="lg:col-span-3"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#E8D5B0] shadow-lg h-[420px] lg:h-full min-h-[360px]">
              <iframe
                key={activeBranch.id}
                src={mapSrc}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Mapa de ${activeBranch.name}`}
                className="absolute inset-0 w-full h-full"
              />
              {/* Map header overlay */}
              <div className="absolute top-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 flex items-center justify-between shadow-md border border-[#E8D5B0]">
                <div>
                  <p className="font-display font-semibold text-[#2C1A0E] text-sm leading-tight">
                    {activeBranch.name}
                  </p>
                  <p className="text-[#8A6645] text-xs">
                    {activeBranch.address} · {activeBranch.city}
                  </p>
                </div>
                <a
                  href={mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 bg-[#D4A017] text-white text-xs font-semibold px-3 py-1.5 rounded-lg hover:bg-[#C8860A] transition-colors flex-shrink-0 ml-3"
                >
                  <ExternalLink size={12} />
                  Abrir
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
