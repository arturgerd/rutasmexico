import { setRequestLocale } from "next-intl/server";
import { getAllDestinations } from "@/lib/data/destinations";
import { getAllAirports } from "@/lib/data/airports";
import { getRecentBlogPosts, getAllBlogSummaries } from "@/lib/data/blog";
import HeroSection from "@/components/home/HeroSection";
import HomeSearchSection from "@/components/home/HomeSearchSection";
import MundialBanner from "@/components/home/MundialBanner";
import FutbolBanner from "@/components/home/FutbolBanner";
import FeaturedDestinations from "@/components/home/FeaturedDestinations";
import HowItWorks from "@/components/home/HowItWorks";
import MapSection from "@/components/home/MapSection";
import AirlineComparisonSection from "@/components/home/AirlineComparisonSection";
import RecentBlogPosts from "@/components/home/RecentBlogPosts";
import HubLinks from "@/components/home/HubLinks";
import WhyMexicoSection from "@/components/editorial/WhyMexicoSection";
import AffiliateDisclosure from "@/components/editorial/AffiliateDisclosure";
import { seoAlternates, seoOpenGraph, localize } from "@/lib/utils";

// Hourly ISR — the home composes data from destinations.json + airports + recent blog
// posts. None of that changes minute-to-minute, but stamping a revalidate window means
// Vercel can serve from edge cache instead of re-rendering on every hit.
export const revalidate = 3600;

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  // Home title is the one place we DO want the brand at the start instead of the
  // suffix, so we use `absolute` to bypass the locale layout's `%s | RutasMéxico` template.
  const title = locale === "es"
    ? "RutasMéxico — Vuelos, autobuses, hoteles y guías de viaje por México"
    : "RutasMéxico — Flights, buses, hotels and travel guides for Mexico";
  const description = locale === "es"
    ? "Compara vuelos (Volaris, VivaAerobus, Aeroméxico), autobuses (ADO, ETN) y hoteles en México. Rutas, destinos y guías para planear tu viaje al mejor precio."
    : "Compare flights (Volaris, VivaAerobus, Aeromexico), buses (ADO, ETN) and hotels in Mexico. Routes, destinations and guides to plan your trip at the best price.";
  return {
    title: { absolute: title },
    description,
    alternates: seoAlternates(locale, ""),
    openGraph: seoOpenGraph(locale, title, description, ""),
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
    },
  };
}

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const [destinations, airports, recentPosts, allPosts] = await Promise.all([
    getAllDestinations(),
    getAllAirports(),
    getRecentBlogPosts(3),
    getAllBlogSummaries(),
  ]);

  return (
    <>
      <HeroSection
        destinations={destinations.slice(0, 8).map((d) => ({ slug: d.slug, name: localize(d.name, locale) }))}
        destinationCount={destinations.length}
        guideCount={allPosts.length}
      />
      <FutbolBanner locale={locale} />
      <MundialBanner locale={locale} />
      <WhyMexicoSection locale={locale} />
      <RecentBlogPosts posts={recentPosts} />
      <FeaturedDestinations destinations={destinations.slice(0, 6)} />
      {/* El buscador y el aviso de afiliados, juntos, después del contenido propio. */}
      <HomeSearchSection airports={airports} locale={locale} />
      <AffiliateDisclosure locale={locale} />
      <MapSection destinations={destinations} />
      <AirlineComparisonSection />
      <HubLinks locale={locale} />
      <HowItWorks />
    </>
  );
}
