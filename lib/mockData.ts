export type CakeCategory = "ganache" | "fondant" | "tallada";
export type SizeKey = "s" | "m" | "l" | "xl";

export interface CakeSize {
  key: SizeKey;
  label: string;
  portions: string;
  price: number;
}

export interface CakeProduct {
  id: string;
  name: string;
  category: CakeCategory;
  slug: string;
  shortDescription: string;
  description: string;
  imageUrl: string;
  hoverImageUrl: string;
  sizes: CakeSize[];
  leadingFeatures: string[];
}

export interface AddonProduct {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  unitLabel: string;
  unitPrice: number;
  minQty: number;
}

export interface Testimonial {
  id: string;
  name: string;
  neighborhood: string;
  text: string;
  stars: number;
  imageUrl: string;
  occasion: string;
  productType: string;
}

export const CAKE_PRODUCTS: CakeProduct[] = [
  {
    id: "ganache-1",
    name: "Torta Ganache",
    category: "ganache",
    slug: "ganache",
    shortDescription: "Decoraciones comestibles en 2D y relieves artesanales",
    description:
      "Elaboradas con ganache de chocolate premium, decoradas a mano con figuras comestibles en 2D y relieves escultóricos. Perfectas para cumpleaños, aniversarios y celebraciones que piden algo especial.",
    imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80",
    hoverImageUrl: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80",
    sizes: [
      { key: "s", label: "Chica", portions: "12/15 porciones", price: 35000 },
      { key: "m", label: "Mediana", portions: "20/25 porciones", price: 55000 },
      { key: "l", label: "Grande", portions: "30/40 porciones", price: 80000 },
      { key: "xl", label: "Extra Grande", portions: "50/60 porciones", price: 120000 },
    ],
    leadingFeatures: [
      "Figuras comestibles a mano",
      "Relieves escultóricos",
      "Rellenos a elección",
      "Personalización total",
    ],
  },
  {
    id: "fondant-1",
    name: "Torta Fondant",
    category: "fondant",
    slug: "fondant",
    shortDescription: "Personajes modelados y diseños únicos en fondant",
    description:
      "Forradas con fondant de alta calidad, incluyen personajes básicos modelados a mano. Ideales para fiestas infantiles y eventos temáticos. Cada torta es una obra única.",
    imageUrl: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800&q=80",
    hoverImageUrl: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80",
    sizes: [
      { key: "s", label: "Chica", portions: "12/15 porciones", price: 45000 },
      { key: "m", label: "Mediana", portions: "20/25 porciones", price: 70000 },
      { key: "l", label: "Grande", portions: "30/40 porciones", price: 95000 },
      { key: "xl", label: "Extra Grande", portions: "50/60 porciones", price: 140000 },
    ],
    leadingFeatures: [
      "Personajes modelados a mano",
      "Fondant importado premium",
      "Diseños temáticos",
      "Acabado impecable",
    ],
  },
  {
    id: "tallada-1",
    name: "Torta Tallada",
    category: "tallada",
    slug: "talladas",
    shortDescription: "Esculturas comestibles talladas con precisión artística",
    description:
      "El punto más alto de la pastelería artística. Tortas talladas para dar forma a cualquier objeto, personaje o concepto. Cada pieza requiere planificación individual y tiempo de producción extendido.",
    imageUrl: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800&q=80",
    hoverImageUrl: "https://images.unsplash.com/photo-1562440499-64c9a111f713?w=800&q=80",
    sizes: [
      { key: "s", label: "Chica", portions: "12/15 porciones", price: 65000 },
      { key: "m", label: "Mediana", portions: "20/25 porciones", price: 100000 },
      { key: "l", label: "Grande", portions: "30/40 porciones", price: 150000 },
      { key: "xl", label: "Extra Grande", portions: "50/60 porciones", price: 220000 },
    ],
    leadingFeatures: [
      "Diseño 3D personalizado",
      "Consulta previa obligatoria",
      "Proceso artístico detallado",
      "Pieza única e irrepetible",
    ],
  },
];

export const ADDON_PRODUCTS: AddonProduct[] = [
  {
    id: "cookies",
    name: "Cookies Decoradas",
    description: "Galletas de manteca decoradas con glasé real, personalizables con diseños a medida.",
    imageUrl: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80",
    unitLabel: "docena",
    unitPrice: 8000,
    minQty: 1,
  },
  {
    id: "cupcakes",
    name: "Cupcakes",
    description: "Cupcakes con frosting artesanal, decorados para combinar con la torta principal.",
    imageUrl: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600&q=80",
    unitLabel: "docena",
    unitPrice: 12000,
    minQty: 1,
  },
  {
    id: "paletas",
    name: "Paletas de Chocolate",
    description: "Paletas de chocolate artesanal con decoración personalizada, perfectas para recuerdos.",
    imageUrl: "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=600&q=80",
    unitLabel: "unidad",
    unitPrice: 6000,
    minQty: 6,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Laura M.",
    neighborhood: "Villa Urquiza",
    text: "Hizo la torta de 15 de mi hija y fue el centro de la fiesta. Profesional, puntual y la decoración era exactamente lo que pedimos. No puedo creer el nivel de detalle.",
    stars: 5,
    imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80",
    occasion: "Torta de 15 años",
    productType: "Torta Ganache",
  },
  {
    id: "t2",
    name: "Carolina P.",
    neighborhood: "Caballito",
    text: "La torta tallada que nos hicieron para el cumpleaños de mi marido dejó a todos sin palabras. Además, riquísima. Ya la tenemos reservada para el año que viene.",
    stars: 5,
    imageUrl: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600&q=80",
    occasion: "Cumpleaños adultos",
    productType: "Torta Tallada",
  },
  {
    id: "t3",
    name: "Daniela R.",
    neighborhood: "San Telmo",
    text: "Contraté la mesa dulce completa para el bautismo y quedó perfecta. Las cookies decoradas fueron un éxito. La comunicación durante todo el proceso, impecable.",
    stars: 5,
    imageUrl: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=600&q=80",
    occasion: "Mesa dulce bautismo",
    productType: "Mesa Dulce Completa",
  },
];

export const FAQ_ITEMS = [
  {
    id: "faq-1",
    question: "¿Con cuánta anticipación debo hacer el pedido?",
    answer:
      "Para tortas ganache y fondant, necesito un mínimo de 7 días de anticipación. Para tortas talladas, el mínimo es 14 días, ya que requieren un proceso de planificación y producción más detallado.",
  },
  {
    id: "faq-2",
    question: "¿Hacen delivery o solo retiro?",
    answer:
      "Ofrecemos ambas opciones. El retiro es sin costo adicional. El delivery tiene un costo según la zona y distancia. Coordinamos los detalles por WhatsApp una vez confirmado el pedido.",
  },
  {
    id: "faq-3",
    question: "¿Puedo traer una imagen de referencia para el diseño?",
    answer:
      "¡Sí, es muy recomendable! Cuanto más detalle nos des sobre lo que imaginás, mejor podemos capturar tu visión. Podés subir imágenes en el formulario de encargo o enviármelas por WhatsApp.",
  },
  {
    id: "faq-4",
    question: "¿Cómo se hace el pago?",
    answer:
      "Solicitamos una seña del 50% para confirmar la fecha en el calendario. El saldo restante se abona antes de la entrega. Aceptamos Mercado Pago, transferencia bancaria y efectivo.",
  },
  {
    id: "faq-5",
    question: "¿Trabajan todos los fines de semana?",
    answer:
      "En general sí, pero la disponibilidad varía según la agenda. El calendario de encargos siempre muestra las fechas disponibles en tiempo real. Si tu fecha favorita está ocupada, podemos ver alternativas.",
  },
  {
    id: "faq-6",
    question: "¿Qué sabores de relleno ofrecen?",
    answer:
      "Trabajamos con una variedad de rellenos: dulce de leche, mousse de chocolate, frutos rojos, maracuyá, crema de vainilla, y más. Consultamos tus preferencias y posibles alergias al momento de confirmar el pedido.",
  },
];

export function getBlockedDatesForDemo(): string[] {
  const today = new Date();
  const blocked: string[] = [];
  const offsets = [3, 7, 11, 18, 23];
  for (const offset of offsets) {
    const d = new Date(today);
    d.setDate(today.getDate() + offset);
    blocked.push(d.toISOString().split("T")[0]);
  }
  return blocked;
}
