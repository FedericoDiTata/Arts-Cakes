import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ink text-linen/70 pt-12 pb-8 px-6 mt-auto">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 pb-8 border-b border-linen/10">
          <div>
            <p className="font-display text-2xl font-semibold text-linen mb-2">
              Arts & Cakes
            </p>
            <p className="text-sm text-linen/50 max-w-xs">
              Tortas artesanales elaboradas con amor en Palermo, Buenos Aires.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
            <Link href="/tortas" className="hover:text-linen transition-colors">Tortas</Link>
            <Link href="/mesa-dulce" className="hover:text-linen transition-colors">Mesa Dulce</Link>
            <Link href="/galeria" className="hover:text-linen transition-colors">Galería</Link>
            <Link href="/nosotras" className="hover:text-linen transition-colors">Nosotras</Link>
            <Link href="/preguntas" className="hover:text-linen transition-colors">Preguntas</Link>
            <Link href="/encargo" className="hover:text-linen transition-colors">Hacer encargo</Link>
          </nav>

          <div className="flex flex-col gap-3 text-sm">
            <a
              href="https://wa.me/5491100000000"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-linen transition-colors"
            >
              WhatsApp
            </a>
            <a
              href="https://instagram.com/artscakes.pasteleria"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-linen transition-colors"
            >
              @artscakes.pasteleria
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-linen/30">
          <p>© {new Date().getFullYear()} Arts & Cakes. Todos los derechos reservados.</p>
          <p className="font-accent italic">Hecho con amor en Argentina</p>
        </div>
      </div>
    </footer>
  );
}
