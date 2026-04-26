# Arts & Cakes — Sitio Web

Sitio web institucional para pastelería artesanal. Construido como demo/plantilla por [BrodhIA](https://github.com/FedericoDiTata).

---

## Stack técnico

| Tecnología | Versión | Uso |
|---|---|---|
| Next.js | 16.2.4 | Framework (App Router) |
| React | 19.2.4 | UI |
| TypeScript | 5.x | Tipado estático |
| Tailwind CSS | 4.x | Estilos (design tokens en `globals.css`) |
| Framer Motion | 12.x | Animaciones (scroll, entrada, hover) |
| Zustand | 5.x | Estado global (formulario de encargo) |
| canvas-confetti | 1.9.x | Efecto de celebración al completar encargo |

---

## Correr en desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

```bash
npm run build   # build de producción
npm run start   # servidor de producción local
```

---

## Estructura del proyecto

```
arts-and-cakes/
├── app/                        # Rutas (Next.js App Router)
│   ├── page.tsx                # Home
│   ├── layout.tsx              # Layout raíz (Navbar + Footer)
│   ├── globals.css             # Design tokens + keyframes globales
│   ├── galeria/page.tsx        # Galería con marquee infinito
│   ├── tortas/                 # Catálogo de productos
│   │   ├── page.tsx            # Vista general
│   │   └── [categoria]/page.tsx # Vista por categoría
│   ├── encargo/                # Formulario de encargo multi-step
│   │   ├── page.tsx
│   │   └── components/         # Step1Calendar, Step2Form, Step3Summary...
│   ├── mesa-dulce/page.tsx     # Página Mesa Dulce
│   ├── nosotras/page.tsx       # Página Sobre mí
│   ├── preguntas/page.tsx      # Preguntas frecuentes
│   └── admin/page.tsx          # Panel admin (gestión de fechas)
│
├── components/
│   ├── home/                   # Secciones de la home
│   │   ├── Hero.tsx            # Slideshow Ken Burns automático
│   │   ├── FeaturedProducts.tsx # Grilla de productos destacados
│   │   ├── HowItWorks.tsx      # Sección "El Proceso" (3 cards)
│   │   ├── Testimonials.tsx    # Portfolio de trabajos realizados
│   │   └── HomeCTA.tsx         # Call-to-action final
│   ├── layout/
│   │   ├── Navbar.tsx          # Navbar (transparente en hero, sólido en resto)
│   │   └── Footer.tsx
│   └── calendar/               # Componentes del calendario de encargos
│
└── lib/
    ├── mockData.ts             # ⭐ DATOS DEL SITIO — editar aquí
    ├── store.ts                # Zustand store (estado del formulario)
    ├── calendarUtils.ts        # Utilidades de fechas
    └── whatsappUtils.ts        # Generador de mensaje WhatsApp
```

---

## Cómo modificar el contenido

### Productos / Tortas
**Archivo:** `lib/mockData.ts` → array `CAKE_PRODUCTS`

```ts
{
  id: "1",
  name: "Torta Ganache",
  category: "tortas-personalizadas",
  price: 15000,
  description: "...",
  imageUrl: "https://...",
  hoverImageUrl: "https://...",   // imagen que aparece en hover
}
```

### Testimonios
**Archivo:** `lib/mockData.ts` → array `TESTIMONIALS`

```ts
{
  id: "1",
  name: "María García",
  neighborhood: "Palermo",
  text: "Cita del testimonio...",
  occasion: "Cumpleaños de 15",
  productType: "Torta Ganache",
  imageUrl: "https://...",
}
```

### Fechas bloqueadas en el calendario
**Archivo:** `lib/mockData.ts` → array `BLOCKED_DATES`

```ts
export const BLOCKED_DATES = ["2025-12-25", "2025-12-31", ...];
```

También se pueden gestionar desde el **panel admin** en `/admin`.

### Fotos del slideshow (Hero)
**Archivo:** `components/home/Hero.tsx` → array `SLIDES`

```ts
const SLIDES = [
  { src: "https://...", alt: "Descripción" },
  ...
];
```

### Fotos de la Galería
**Archivo:** `app/galeria/page.tsx` → arrays `ROW_1` y `ROW_2`

```ts
const ROW_1 = [
  { id: 1, src: "https://...", alt: "Descripción" },
  ...
];
```

### Link de Instagram
**Archivo:** `app/galeria/page.tsx` → último bloque `<a href="...">`

### Info de la pastelera ("Sobre mí")
**Archivo:** `app/nosotras/page.tsx`

---

## Design tokens

Todos los colores y tipografías están definidos en `app/globals.css` bajo `@theme inline {}`:

```css
@theme inline {
  --color-linen: #FAFAF8;          /* fondo principal */
  --color-linen-deep: #F1EBE2;     /* fondo secciones alternadas */
  --color-ink: #1C1C1C;            /* texto principal */
  --color-ink-muted: #6B6B6B;      /* texto secundario */
  --color-terracotta: #D4673A;     /* color acento */
  --color-terracotta-d: #B0522C;   /* acento oscuro (hover) */
  --color-sage: #7A9A82;           /* acento secundario */
  --color-surface: #FFFFFF;        /* fondo de cards */

  --font-display: Fraunces;        /* títulos grandes */
  --font-body: Outfit;             /* texto corrido */
  --font-accent: Cormorant;        /* citas, detalles */
}
```

Para cambiar la paleta de colores del sitio completo, solo modificar estos valores.

---

## Secciones del sitio

| Ruta | Descripción |
|---|---|
| `/` | Home: Hero + Destacados + Proceso + Testimonios + CTA |
| `/tortas` | Catálogo completo de productos |
| `/tortas/[categoria]` | Filtrado por categoría |
| `/galeria` | Galería con marquee infinito (3 filas) |
| `/encargo` | Formulario multi-step: fecha → datos → confirmación |
| `/mesa-dulce` | Info sobre servicios de mesa dulce |
| `/nosotras` | Página "Sobre mí" de la pastelera |
| `/preguntas` | Preguntas frecuentes |
| `/admin` | Panel de administración (gestión de fechas) |
