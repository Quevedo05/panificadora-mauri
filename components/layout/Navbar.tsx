"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";

const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Productos", href: "#productos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Sucursales", href: "#sucursales" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#FFFDF7] shadow-lg shadow-[#2C1A0E]/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#inicio");
            }}
            className="flex items-center gap-3 flex-shrink-0"
          >
            <div className="relative w-12 h-12">
              <Image
                src="/logo.png"
                alt="Panificadora Mauri"
                fill
                className="object-contain"
                onError={(e) => {
                  // Fallback if logo doesn't load
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <div>
              <span
                className={`font-display font-bold text-xl leading-none block ${
                  scrolled ? "text-[#2C1A0E]" : "text-white"
                }`}
              >
                Mauri
              </span>
              <span
                className={`text-xs tracking-wider ${
                  scrolled ? "text-[#8A6645]" : "text-white/70"
                }`}
              >
                PANIFICADORA
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:bg-[#D4A017]/10 hover:text-[#D4A017] ${
                  scrolled ? "text-[#5C3D1E]" : "text-white/90 hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:4212736"
              className={`hidden sm:flex items-center gap-2 text-sm font-medium transition-colors ${
                scrolled ? "text-[#5C3D1E]" : "text-white/90"
              }`}
            >
              <Phone size={15} />
              <span>4212736</span>
            </a>
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contacto");
              }}
              className="hidden md:block btn-primary !py-2 !px-5 text-sm"
            >
              Hacer Pedido
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled
                  ? "text-[#2C1A0E] hover:bg-[#F5EDD6]"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label="Menú"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#FFFDF7] border-t border-[#E8D5B0] px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="block px-4 py-3 text-[#5C3D1E] rounded-lg hover:bg-[#F5EDD6] hover:text-[#D4A017] font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-[#E8D5B0]">
            <a
              href="tel:4212736"
              className="flex items-center gap-2 px-4 py-3 text-[#5C3D1E] font-medium"
            >
              <Phone size={16} />
              4212736
            </a>
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contacto");
              }}
              className="btn-primary w-full text-center !py-3 mt-2 block"
            >
              Hacer Pedido
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
