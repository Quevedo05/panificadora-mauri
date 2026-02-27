import Image from "next/image";
import { Phone, Mail, MapPin, Facebook } from "lucide-react";

const QUICK_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Productos", href: "#productos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Sucursales", href: "#sucursales" },
  { label: "Contacto", href: "#contacto" },
];

const PRODUCTS_LINKS = [
  "Panificación",
  "Pastas Frescas",
  "Repostería",
  "Embutidos",
  "Comidas",
  "Congelados",
];

export default function Footer() {
  return (
    <footer className="bg-[#2C1A0E] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="relative w-12 h-12 bg-white/10 rounded-full overflow-hidden flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="Panificadora Mauri"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="font-display font-bold text-xl leading-none">Mauri</p>
                <p className="text-xs text-white/50 tracking-wider">PANIFICADORA</p>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Compartiendo nobleza desde los años 70. Una empresa familiar
              sanjuanina con más de 45 años de tradición artesanal.
            </p>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-[#1464d2] text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
            >
              <Facebook size={15} />
              Seguinos en Facebook
            </a>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-5 text-[#D4A017]">
              Navegación
            </h4>
            <ul className="space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-[#D4A017] text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-5 text-[#D4A017]">
              Productos
            </h4>
            <ul className="space-y-2">
              {PRODUCTS_LINKS.map((p) => (
                <li key={p}>
                  <span className="text-white/60 text-sm">{p}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-5 text-[#D4A017]">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#D4A017] mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm">
                  Calle Gral Acha 467 Norte
                  <br />
                  San Juan, Argentina
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#D4A017] flex-shrink-0" />
                <a
                  href="tel:4212736"
                  className="text-white/60 hover:text-[#D4A017] text-sm transition-colors"
                >
                  4212736 / 4211132
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#D4A017] flex-shrink-0" />
                <a
                  href="mailto:info@panificadoramauri.com.ar"
                  className="text-white/60 hover:text-[#D4A017] text-sm transition-colors"
                >
                  info@panificadoramauri.com.ar
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-white/40 text-sm">
          <p>
            © {new Date().getFullYear()} Panificadora Mauri. Todos los derechos reservados.
          </p>
          <p>
            Diseñado con{" "}
            <span className="text-[#D4A017]">♥</span>{" "}
            en San Juan, Argentina
          </p>
        </div>
      </div>
    </footer>
  );
}
