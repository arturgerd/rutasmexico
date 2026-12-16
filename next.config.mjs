import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/es",
        permanent: true,
      },
      // Removed/renamed blog posts → closest live equivalent. These specific
      // slugs were indexed by Google but the underlying entries were deleted,
      // so the URLs were 404'ing and showing up as duplicates without canonical
      // in Search Console. Keep these BEFORE the /fr/* catch-all so we redirect
      // in one hop instead of two.
      {
        // Old un-prefixed URL Google had indexed; the post itself never existed
        // in the current data set, so 301 to the blog index instead of leaving
        // it as a 404 in Search Console.
        source: "/blog/semana-santa-mexico",
        destination: "/es/blog",
        permanent: true,
      },
      {
        source: "/:locale(es|en)/blog/mejores-hoteles-playa-mexico",
        destination: "/:locale/blog/riviera-maya-vs-nayarit",
        permanent: true,
      },
      {
        source: "/fr/blog/mejores-hoteles-playa-mexico",
        destination: "/es/blog/riviera-maya-vs-nayarit",
        permanent: true,
      },
      {
        source: "/:locale(es|en)/blog/autobuses-playas-mexico",
        destination: "/:locale/blog/autobuses-mexico",
        permanent: true,
      },
      {
        source: "/fr/blog/autobuses-playas-mexico",
        destination: "/es/blog/autobuses-mexico",
        permanent: true,
      },
      // /fr/* → /es/*. FR was never beyond ~20% translation parity, so every
      // /fr URL rendered Spanish copy under <html lang="es"> — duplicate content
      // in Google's eyes. We tried this in middleware.ts first (kept as fallback)
      // but Vercel serves the statically pre-rendered /fr HTML from edge cache
      // BEFORE middleware fires, so the redirect never ran. redirects() in
      // next.config.mjs runs at the Vercel edge layer ahead of both static
      // serving and middleware, so it actually fires. Reverse this when FR
      // translations reach parity.
      {
        source: "/fr",
        destination: "/es",
        permanent: true,
      },
      {
        source: "/fr/:path*",
        destination: "/es/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    // CSP allowlist tuned for the third-parties we actually load:
    //   gtag/GA, AdSense, Travelpayouts (tp.media + emrldco.com), Unsplash images.
    // Inline scripts are allowed via 'unsafe-inline' because Next.js streams server actions
    // and the AdSense init snippet needs it; tighten with nonces if/when we move off SSR streams.
    // AdSense aprobado el 8/12/2026 y activado el 15/12: al prender el script, la CSP
    // bloqueaba la calidad de trafico de Google (*.adtrafficquality.google, que detecta
    // clics invalidos: bloquearla puede bajar el llenado y los pagos) y los mensajes de
    // privacidad (fundingchoicesmessages.google.com). Dominios segun la guia de CSP de
    // AdSense; adservice/googleadservices los piden los anuncios de conversion.
    const GOOGLE_ADS = "https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://*.googleadservices.com https://adservice.google.com https://www.google.com https://*.gstatic.com";
    const csp = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://tp.media https://emrldco.com https://*.tp.media ${GOOGLE_ADS}`,
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://emrldco.com",
      // El widget de Travelpayouts crea un worker desde blob: (sin esto cae al
      // fallback de script-src y el navegador lo bloquea).
      "worker-src 'self' blob:",
      "font-src 'self' https://fonts.gstatic.com data:",
      `img-src 'self' data: blob: https://images.unsplash.com https://www.googletagmanager.com https://*.googlesyndication.com https://*.google.com https://*.doubleclick.net https://tp.media https://*.tile.openstreetmap.org https://tile.openstreetmap.org ${GOOGLE_ADS}`,
      `connect-src 'self' https://www.google-analytics.com https://*.googletagmanager.com https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.doubleclick.net https://tp.media https://emrldco.com https://www.travelpayouts.com ${GOOGLE_ADS}`,
      `frame-src 'self' https://*.googlesyndication.com https://*.doubleclick.net https://tp.media https://www.google.com https://maps.google.com ${GOOGLE_ADS}`,
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
      "upgrade-insecure-requests",
    ].join("; ");

    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(self), interest-cohort=()",
          },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
