import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeader from "@/components/ui/SectionHeader";
import { PRODUCTS } from "@/lib/data";
import {
  Wheat,
  UtensilsCrossed,
  Cake,
  ChefHat,
  Beef,
  Snowflake,
  Package,
} from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  Wheat: <Wheat size={22} />,
  UtensilsCrossed: <UtensilsCrossed size={22} />,
  Cake: <Cake size={22} />,
  ChefHat: <ChefHat size={22} />,
  Beef: <Beef size={22} />,
  Snowflake: <Snowflake size={22} />,
  Package: <Package size={22} />,
};

export default function Productos() {
  return (
    <section className="py-24 bg-[#FFFDF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            label="Lo que ofrecemos"
            title="Nuestros Productos"
            subtitle="Siete líneas de productos elaborados con ingredientes seleccionados y las recetas de siempre."
          />
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCTS.map((product, idx) => (
            <AnimatedSection key={product.id} delay={idx * 0.07} direction="up">
              <div className="group bg-white rounded-3xl overflow-hidden border border-[#E8D5B0] card-hover h-full flex flex-col">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  {/* Icon badge */}
                  <div className="absolute top-3 right-3 w-10 h-10 bg-[#D4A017] rounded-full flex items-center justify-center text-white shadow-lg">
                    {ICON_MAP[product.icon]}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display font-bold text-xl text-[#2C1A0E] mb-2">
                    {product.name}
                  </h3>
                  <p className="text-[#8A6645] text-sm leading-relaxed mb-4">
                    {product.description}
                  </p>

                  {/* Items list */}
                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-1.5">
                      {product.items.map((item) => (
                        <span
                          key={item}
                          className="bg-[#F5EDD6] text-[#5C3D1E] text-xs px-2.5 py-1 rounded-full font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom CTA */}
        <AnimatedSection delay={0.3} className="text-center mt-14">
          <p className="text-[#5C3D1E] mb-5">
            ¿Necesitás algo especial? Consultanos sobre pedidos al por mayor.
          </p>
          <a href="#contacto" className="btn-outline-gold">
            Consultar por Mayorista
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
}
