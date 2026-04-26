import Link from "next/link";

export default function NosotrasPage() {
  return (
    <div className="min-h-[100dvh] bg-linen pt-28 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          {/* Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80"
                alt="Natalia — Arts & Cakes"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-terracotta text-white rounded-2xl px-5 py-3 hidden md:block">
              <p className="font-display text-sm font-semibold">[Tu barrio], CABA</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-terracotta text-xs uppercase tracking-widest font-body mb-4">
              Sobre mí
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink tracking-tight mb-2">
              Hola, soy Natalia
            </h1>
            <p className="font-accent italic text-ink-muted text-xl mb-8">
              — la pastelera detrás de Arts & Cakes
            </p>

            <div className="space-y-4 font-body text-ink-muted leading-relaxed text-sm">
              <p>
                Empecé a hacer tortas como hobby y en algún punto dejó de ser un hobby
                para convertirse en mi trabajo. Lo que más me gusta de este oficio es
                que cada encargo es único: nunca hago dos tortas iguales.
              </p>
              <p>
                Trabajo desde casa, en mi barrio. Cada torta pasa por mis manos desde el
                inicio hasta el final: el bizcocho, el relleno, la decoración. Sin
                intermediarios, sin atajos.
              </p>
              <p>
                Si tenés algo en mente, aunque sea una idea vaga, escribime. Juntas
                podemos convertirlo en una torta que cuente tu historia.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/encargo"
                className="inline-flex items-center gap-2 bg-terracotta text-white font-medium px-7 py-3.5 rounded-full hover:bg-terracotta-d transition-all duration-300 active:scale-95 text-sm"
              >
                Hacer un encargo →
              </Link>
              <a
                href="https://wa.me/5491100000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-black/10 text-ink font-medium px-7 py-3.5 rounded-full hover:border-ink transition-colors text-sm"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
