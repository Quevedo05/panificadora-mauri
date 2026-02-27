import Image from "next/image";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1920&q=85"
        alt="Panificadora Mauri - Pan artesanal"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/75" />

      {/* Warm color tint */}
      <div className="absolute inset-0 bg-[#8B4513]/15" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#D4A017]/20 backdrop-blur-sm border border-[#D4A017]/40 text-[#D4A017] px-5 py-2 rounded-full text-sm font-medium mb-8 tracking-wide">
          <span className="w-2 h-2 bg-[#D4A017] rounded-full animate-pulse" />
          San Juan · Argentina · Desde los años 70
        </div>

        {/* Main heading */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.05]">
          Panificadora
          <span className="block text-[#D4A017]">Mauri</span>
        </h1>

        {/* Tagline */}
        <p className="text-white/85 text-xl sm:text-2xl md:text-3xl font-light mb-4 italic font-display">
          &ldquo;Compartiendo nobleza por 45 años&rdquo;
        </p>

        <p className="text-white/65 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Pan artesanal, pastas frescas, embutidos y más. Una empresa familiar
          con 6 sucursales en San Juan y Mendoza.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#productos" className="btn-primary !text-base !px-10 !py-4">
            Ver Productos
          </a>
          <a
            href="#nosotros"
            className="btn-outline-white !text-base !px-10 !py-4"
          >
            Conocenos
          </a>
        </div>

        {/* Stats bar */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { value: "45+", label: "Años de Historia" },
            { value: "6", label: "Sucursales" },
            { value: "7", label: "Líneas de Productos" },
            { value: "4", label: "Provincias" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4"
            >
              <p className="font-display text-3xl sm:text-4xl font-bold text-[#D4A017]">
                {stat.value}
              </p>
              <p className="text-white/70 text-xs sm:text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#nosotros"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={32} />
      </a>
    </div>
  );
}
