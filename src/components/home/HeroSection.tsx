"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { PAGE_HERO_IMAGES } from "@/lib/destination-images";
import FlagMX from "@/components/ui/FlagMX";

interface HeroSectionProps {
  /** Solo slug y nombre: lo mínimo para los accesos directos, sin inflar el payload. */
  destinations: { slug: string; name: string }[];
  destinationCount: number;
  guideCount: number;
}

// La portada abría con un buscador de vuelos, avisos de afiliados y cifras de
// inventario de los socios (700+ aerolíneas, 2M+ hoteles): para un revisor de
// AdSense eso dice "sitio de afiliados" en tres segundos. Ahora abre con lo que
// es propio (destinos, rutas y guías) y el buscador baja a HomeSearchSection.
export default function HeroSection({ destinations, destinationCount, guideCount }: HeroSectionProps) {
  const t = useTranslations("home");
  const locale = useLocale();
  const es = locale === "es";
  const heroAlt = es
    ? "Vista panorámica de destinos turísticos en México: ciudades, playas y arquitectura"
    : "Panoramic view of travel destinations in Mexico: cities, beaches and architecture";

  return (
    <section className="relative overflow-hidden min-h-[520px] md:min-h-[600px] flex items-center">
      <Image
        src={PAGE_HERO_IMAGES.home}
        alt={heroAlt}
        fill
        className="object-cover"
        priority
        sizes="100vw"
        quality={75}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-br from-terracotta-600/30 to-azul-900/40" />

      <div className="container-custom relative z-10 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
            <FlagMX className="w-5 h-3.5" />
            <span className="text-white text-sm font-medium">
              {es
                ? `${destinationCount} destinos y ${guideCount} guías de viaje con fuentes`
                : `${destinationCount} destinations and ${guideCount} travel guides with sources`}
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-lg">
            {t("heroTitle")}
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed drop-shadow">
            {t("heroSubtitle")}
          </p>

          {/* Acción principal: elegir destino. */}
          <p className="text-white font-display font-semibold text-xl mb-4 drop-shadow">
            {es ? "¿A dónde vas?" : "Where are you going?"}
          </p>
          <ul className="flex flex-wrap justify-center gap-2 mb-8" aria-label={es ? "Destinos" : "Destinations"}>
            {destinations.map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/${locale}/destinos/${d.slug}`}
                  className="inline-block bg-white/15 hover:bg-white/30 backdrop-blur-sm text-white text-sm font-medium rounded-full px-4 py-2 border border-white/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href={`/${locale}/destinos`}
              className="inline-flex items-center justify-center bg-terracotta-500 hover:bg-terracotta-600 text-white font-semibold rounded-xl px-6 py-3 shadow-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {es ? "Ver todos los destinos" : "See all destinations"}
            </Link>
            <Link
              href={`/${locale}/rutas`}
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl px-6 py-3 border border-white/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {es ? "Comparar rutas entre ciudades" : "Compare routes between cities"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
