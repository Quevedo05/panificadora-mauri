import Hero from "@/components/sections/Hero";
import Nosotros from "@/components/sections/Nosotros";
import Productos from "@/components/sections/Productos";
import Servicios from "@/components/sections/Servicios";
import Sucursales from "@/components/sections/Sucursales";
import Contacto from "@/components/sections/Contacto";

export default function HomePage() {
  return (
    <>
      <section id="inicio">
        <Hero />
      </section>
      <section id="nosotros">
        <Nosotros />
      </section>
      <section id="productos">
        <Productos />
      </section>
      <section id="servicios">
        <Servicios />
      </section>
      <section id="sucursales">
        <Sucursales />
      </section>
      <section id="contacto">
        <Contacto />
      </section>
    </>
  );
}
