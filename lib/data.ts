import { Product, Service, Branch, Stat } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "panificacion",
    name: "Panificación",
    description:
      "Panes artesanales elaborados con recetas tradicionales que acompañan cada comida.",
    items: ["Facturas", "Pan Trincha", "Pan Flauta Salvado", "Pan Baguet", "Pan de Miga"],
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&q=80",
    icon: "Wheat",
  },
  {
    id: "pastas",
    name: "Pastas",
    description:
      "Pastas frescas elaboradas con las recetas artesanales de la familia Rodríguez.",
    items: ["Fideos frescos", "Ñoquis", "Lasagna", "Ravioles"],
    image:
      "https://images.unsplash.com/photo-1551183053-bf91b4d73d7f?w=600&q=80",
    icon: "UtensilsCrossed",
  },
  {
    id: "reposteria",
    name: "Repostería",
    description:
      "Tortas, medialunas y dulces para endulzar cada momento especial.",
    items: ["Medialunas", "Tortas", "Budines", "Alfajores"],
    image:
      "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&q=80",
    icon: "Cake",
  },
  {
    id: "comidas",
    name: "Comidas",
    description:
      "Platos listos para llevar o calentar en casa, elaborados con ingredientes de primera calidad.",
    items: ["Milanesas", "Supremas", "Empanadas"],
    image:
      "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=600&q=80",
    icon: "ChefHat",
  },
  {
    id: "embutidos",
    name: "Embutidos",
    description:
      "Chacinados artesanales elaborados con carne de ganado vacuno de alta calidad.",
    items: ["Chorizo", "Morcilla", "Salame", "Salame Milán", "Paleta"],
    image:
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=600&q=80",
    icon: "Beef",
  },
  {
    id: "congelados",
    name: "Congelados",
    description:
      "Productos ultra-congelados que mantienen toda la calidad y sabor Mauri.",
    items: ["Empanadas congeladas", "Pastas congeladas", "Panes congelados"],
    image:
      "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=600&q=80",
    icon: "Snowflake",
  },
  {
    id: "snacks",
    name: "Snacks",
    description: "Chips y snacks crocantes ideales para compartir en familia.",
    items: ["Chips variados"],
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
    icon: "Package",
  },
];

export const SERVICES: Service[] = [
  {
    id: "eventos",
    name: "Asesoramiento de Eventos",
    description:
      "Planificamos el catering ideal para tu evento con paquetes completos a medida.",
    icon: "CalendarHeart",
  },
  {
    id: "catering",
    name: "Catering",
    description:
      "Servicio completo de catering para empresas, eventos sociales y celebraciones.",
    icon: "Utensils",
  },
  {
    id: "delivery",
    name: "Delivery en San Juan",
    description:
      "Llevamos tus pedidos a domicilio en toda la ciudad de San Juan.",
    icon: "Truck",
    highlight: "Zona San Juan Capital",
  },
  {
    id: "parallevar",
    name: "Comidas para Llevar",
    description:
      "Platos listos y comidas calientes para retirar por nuestras sucursales.",
    icon: "ShoppingBag",
  },
  {
    id: "nutricional",
    name: "Asesoramiento Nutricional",
    description:
      "Consultas con Lic. Analía Rodríguez todos los jueves a partir de las 8:30 hs.",
    icon: "HeartPulse",
    highlight: "Lic. Analía Rodríguez",
    contact: "0264-154435948",
  },
  {
    id: "mayorista",
    name: "Distribución Mayorista",
    description:
      "Distribuimos nuestros productos a comercios de Córdoba, San Luis, Santiago del Estero y La Rioja.",
    icon: "PackageOpen",
  },
];

export const BRANCHES: Branch[] = [
  {
    id: "principal",
    name: "Casa Central (Fábrica)",
    address: "Calle Gral Acha 467 Norte",
    city: "San Juan Capital",
    phone: ["4212736", "4211132"],
    isPrincipal: true,
    mapQuery: "Calle+Gral+Acha+467+Norte+San+Juan+Argentina",
  },
  {
    id: "centro",
    name: "Sucursal Centro",
    address: "Tucumán y Santa Fe",
    city: "San Juan Capital",
    phone: ["0264-4222135"],
    mapQuery: "Tucumán+y+Santa+Fe+San+Juan+Argentina",
  },
  {
    id: "rawson",
    name: "Sucursal Rawson",
    address: "Av. España 244",
    city: "Rawson, San Juan",
    phone: ["0264-4240303"],
    mapQuery: "Av+España+244+Rawson+San+Juan+Argentina",
  },
  {
    id: "rivadavia",
    name: "Sucursal Rivadavia",
    address: "Av. Libertador San Martín 4018 Este",
    city: "Rivadavia, San Juan",
    phone: ["0264-4266786"],
    mapQuery: "Av+Libertador+San+Martin+4018+Este+Rivadavia+San+Juan+Argentina",
  },
  {
    id: "caucete",
    name: "Sucursal Caucete",
    address: "Diagonal Sarmiento e Ig. De La Rosa",
    city: "Caucete, San Juan",
    phone: ["0264-4963131"],
    mapQuery: "Diagonal+Sarmiento+Caucete+San+Juan+Argentina",
  },
  {
    id: "mendoza",
    name: "Sucursal Mendoza",
    address: "Córdoba 90",
    city: "Mendoza Capital",
    phone: ["0261-4256187", "0261-4296626"],
    mapQuery: "Córdoba+90+Mendoza+Argentina",
  },
];

export const STATS: Stat[] = [
  { value: "45+", label: "Años de Historia" },
  { value: "6", label: "Sucursales" },
  { value: "7", label: "Líneas de Productos" },
  { value: "4", label: "Provincias" },
];
