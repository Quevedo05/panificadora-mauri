import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";
import { CheckCircle } from "lucide-react";

const VALUES = [
  "Ingredientes de primera calidad en cada producto",
  "Recetas artesanales de la familia Rodríguez",
  "Distribución nacional a 4 provincias",
  "Asesoramiento nutricional profesional",
];

export default function Nosotros() {
  return (
    <section className="py-24 bg-[#FDF6E3] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images side */}
          <AnimatedSection direction="left" className="relative">
            <div className="relative">
              {/* Main image */}
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1556471013-0001958d2202?w=800&q=80"
                  alt="Artesano panadero"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Color overlay */}
                <div className="absolute inset-0 bg-[#D4A017]/10" />
              </div>

              {/* Floating card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl border border-[#E8D5B0] max-w-[200px]">
                <p className="font-display text-4xl font-bold text-[#D4A017] leading-none">
                  45+
                </p>
                <p className="text-[#5C3D1E] text-sm mt-1 leading-tight">
                  Años de tradición artesanal
                </p>
              </div>

              {/* Small top image */}
              <div className="absolute -top-8 -right-8 hidden xl:block w-44 h-44 rounded-2xl overflow-hidden shadow-xl border-4 border-[#FDF6E3]">
                <Image
                  src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80"
                  alt="Pan artesanal Mauri"
                  fill
                  className="object-cover"
                  sizes="176px"
                />
              </div>
            </div>
          </AnimatedSection>

          {/* Text side */}
          <AnimatedSection direction="right" delay={0.1}>
            <SectionHeader
              label="Nuestra Historia"
              title={`Una familia,\nuna tradición`}
              centered={false}
            />

            <div className="space-y-5 text-[#5C3D1E] leading-relaxed">
              <p>
                <strong className="text-[#2C1A0E]">
                  Panificadora Mauri es una empresa sanjuanina
                </strong>{" "}
                fundada por la familia Rodríguez en la década del 70. Con más de
                45 años de historia, nos convertimos en un referente de la
                panificación artesanal en San Juan y Mendoza.
              </p>
              <p>
                Comenzamos con una única sucursal y el sueño de llevar pan de
                calidad a cada hogar. Hoy contamos con{" "}
                <strong className="text-[#2C1A0E]">6 sucursales</strong> y una
                planta de producción propia, manteniendo siempre el mismo
                compromiso con la calidad y el sabor.
              </p>
              <p>
                Nuestros productos llegan a{" "}
                <strong className="text-[#2C1A0E]">
                  Córdoba, San Luis, Santiago del Estero y La Rioja
                </strong>
                , llevando la nobleza del pan artesanal sanjuanino a toda la
                región.
              </p>
            </div>

            {/* Values */}
            <ul className="mt-8 space-y-3">
              {VALUES.map((value) => (
                <li key={value} className="flex items-start gap-3">
                  <CheckCircle
                    size={20}
                    className="text-[#D4A017] flex-shrink-0 mt-0.5"
                  />
                  <span className="text-[#5C3D1E] text-sm">{value}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-10">
              <a href="#productos" className="btn-primary">
                Ver Nuestros Productos
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
