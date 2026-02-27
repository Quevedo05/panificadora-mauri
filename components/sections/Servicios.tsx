"use client";

import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";
import { SERVICES } from "@/lib/data";
import {
  CalendarHeart,
  Utensils,
  Truck,
  ShoppingBag,
  HeartPulse,
  PackageOpen,
  Phone,
} from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  CalendarHeart: <CalendarHeart size={28} />,
  Utensils: <Utensils size={28} />,
  Truck: <Truck size={28} />,
  ShoppingBag: <ShoppingBag size={28} />,
  HeartPulse: <HeartPulse size={28} />,
  PackageOpen: <PackageOpen size={28} />,
};

export default function Servicios() {
  return (
    <section className="py-24 bg-[#F5EDD6] relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#D4A017]/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#8B4513]/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            label="Lo que hacemos"
            title="Nuestros Servicios"
            subtitle="Más que una panadería: te acompañamos en cada momento con servicios pensados para vos."
          />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <AnimatedSection key={service.id} delay={idx * 0.08} direction="up">
              <div
                className={`bg-white rounded-3xl p-7 h-full border card-hover flex flex-col ${
                  service.id === "nutricional"
                    ? "border-[#4A7C59] ring-1 ring-[#4A7C59]/20"
                    : "border-[#E8D5B0]"
                }`}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-white ${
                    service.id === "nutricional"
                      ? "bg-[#4A7C59]"
                      : "bg-[#D4A017]"
                  }`}
                >
                  {ICON_MAP[service.icon]}
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-xl text-[#2C1A0E] mb-2">
                  {service.name}
                </h3>
                <p className="text-[#8A6645] text-sm leading-relaxed flex-1">
                  {service.description}
                </p>

                {/* Highlight badge */}
                {service.highlight && (
                  <div className="mt-4">
                    <span
                      className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${
                        service.id === "nutricional"
                          ? "bg-[#4A7C59]/10 text-[#4A7C59]"
                          : "bg-[#D4A017]/10 text-[#D4A017]"
                      }`}
                    >
                      {service.highlight}
                    </span>
                  </div>
                )}

                {/* Contact for nutritional */}
                {service.contact && (
                  <a
                    href={`tel:${service.contact}`}
                    className="mt-3 flex items-center gap-2 text-[#4A7C59] text-sm font-medium hover:underline"
                  >
                    <Phone size={14} />
                    {service.contact}
                  </a>
                )}

                {/* Delivery zone tag */}
                {service.id === "delivery" && (
                  <div className="mt-4 bg-[#D4A017]/10 rounded-xl p-3">
                    <p className="text-[#8B4513] text-xs">
                      Consultanos por las zonas de entrega disponibles.
                    </p>
                  </div>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
