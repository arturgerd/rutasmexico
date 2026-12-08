import { Airport } from "@/types/airport";
import TravelSearchTabs from "@/components/widgets/TravelSearchTabs";
import { t3 } from "@/lib/utils";

interface HomeSearchSectionProps {
  airports: Airport[];
  locale: string;
}

// El buscador de vuelos, hoteles y autos vivía en el encabezado de la portada.
// Sigue aquí, completo y con su aviso de afiliados al lado, pero ya no es lo
// primero que ve quien llega: eso ahora son los destinos y las guías.
export default function HomeSearchSection({ airports, locale }: HomeSearchSectionProps) {
  return (
    <section className="py-12 md:py-16 bg-arena-50" aria-labelledby="buscador-titulo">
      <div className="container-custom max-w-4xl">
        <h2 id="buscador-titulo" className="font-display text-2xl md:text-3xl font-bold text-arena-900 text-center mb-2">
          {t3(locale, "Compara vuelos, hoteles y autos", "Compare flights, hotels and cars")}
        </h2>
        <p className="text-arena-700 text-center mb-6 max-w-2xl mx-auto">
          {t3(locale,
            "Cuando ya sepas a dónde vas, busca el mejor precio entre aerolíneas, hoteles y arrendadoras.",
            "Once you know where you are going, find the best price across airlines, hotels and car rentals."
          )}
        </p>
        <TravelSearchTabs airports={airports} />
        <p className="mt-3 text-xs text-arena-600 max-w-2xl mx-auto text-center leading-relaxed">
          {t3(locale,
            "Comparamos precios de socios verificados (Travelpayouts, Aviasales). Recibimos comisión si reservas, pero las recomendaciones editoriales son independientes y los precios reflejan datos públicos en tiempo real.",
            "We compare prices from verified partners (Travelpayouts, Aviasales). We earn a commission if you book, but our editorial recommendations are independent and prices reflect public real-time data."
          )}
        </p>
      </div>
    </section>
  );
}
