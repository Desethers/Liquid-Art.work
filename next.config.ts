import type { NextConfig } from "next";

/* Sites autorisés à afficher celui-ci dans une iframe. Ajouter ici l'origine
 * exacte (https://…) d'un site tiers, un portfolio par exemple. Pas de
 * X-Frame-Options : il ne sait pas lister d'origines et ferait doublon. */
const FRAME_ANCESTORS = ["'self'", "https://rr-design.vercel.app"];

/* CSP volontairement partielle : ni script-src ni connect-src, car l'agenda
 * Cal.com, Vercel Analytics et les scripts inline de Next devraient d'abord
 * être vérifiés un par un en conditions réelles. */
const SECURITY_HEADERS = [
  {
    key: "Content-Security-Policy",
    value: [
      `frame-ancestors ${FRAME_ANCESTORS.join(" ")}`,
      "base-uri 'self'",
      "object-src 'none'",
      "form-action 'self'",
    ].join("; "),
  },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: __dirname,
  },
  images: {
    // Ajouté pour que les composants qui utilisent `quality={92}` puissent vraiment
    // produire du q=92 au lieu de retomber sur la valeur par défaut (75).
    qualities: [75, 92],
    // Photos Unsplash (licence libre) servies depuis leur CDN.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  async headers() {
    return [{ source: "/:path*", headers: SECURITY_HEADERS }];
  },
  async redirects() {
    /* L'ordre compte : Next applique la première règle qui matche et renvoie
     * un 308 au client. Les règles les plus spécifiques doivent donc précéder
     * les génériques, sinon /products/archive part sur /tools/archive et se
     * fait rediriger une seconde fois — une chaîne que Google suit mais qui
     * dilue le signal. */
    return [
      /* Vitreen est devenu Good Artworks (2026-11), puis Liquid Artwork
       * (2026-12). Les anciens domaines renvoient chaque chemin directement vers
       * replywith.art en 301, sans chaîne, pour transférer le référencement.
       * Le site est passé de liquidart.work à replywith.art le 2026-12-27.
       * liquidart.work n'est volontairement pas redirigé : il servira à un
       * autre projet.
       * En tête de liste : l'hôte passe avant tout le reste. */
      ...["goodart.works", "www.goodart.works", "vitreen.art", "www.vitreen.art"].map((value) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value }],
        destination: "https://replywith.art/:path*",
        statusCode: 301 as const,
      })),
      /* Studio a quitté Liquid Artwork : le site vit désormais sur son propre domaine.
       * La redirection préserve la structure de chemin, donc /studio/fr arrive
       * sur forart.world/fr et les anciennes URL d'images retombent sur leurs
       * équivalentes — un seul saut dans tous les cas. */
      { source: "/studio", destination: "https://forart.world", permanent: true },
      {
        source: "/studio/:path*",
        destination: "https://forart.world/:path*",
        permanent: true,
      },
      /* Pages renommées pour des URL lisibles (2026-10) : /tools/* devient
       * /product/*, les solutions prennent un slug explicite, Viewing Rooms et
       * Artistes ne sont plus publiées. Chaque ancienne URL — y compris les
       * plus anciennes (/products/*, /tools/archive, custom-operations) — va
       * directement à sa destination finale, sans chaîne. */
      ...[
        ["/tools/artwork-inventory", "/product/artwork-inventory"],
        ["/tools/archive", "/product/artwork-inventory"],
        ["/products/archive", "/product/artwork-inventory"],
        ["/products/artwork-inventory", "/product/artwork-inventory"],
        ["/tools/sales-assistant", "/product/sales-conversations"],
        ["/tools/custom-operations", "/product/sales-conversations"],
        ["/products/custom-operations", "/product/sales-conversations"],
        ["/products/sales-assistant", "/product/sales-conversations"],
        ["/solutions/galleries", "/solutions/art-galleries"],
        ["/solutions/advisors", "/solutions/art-advisors-dealers"],
        ["/tools/viewing-rooms", "/"],
        ["/products/viewing-rooms", "/"],
        ["/solutions/artists", "/"],
      ].flatMap(([source, destination]) => [
        { source, destination, permanent: true },
        {
          source: `/fr${source}`,
          destination: destination === "/" ? "/fr" : `/fr${destination}`,
          permanent: true,
        },
      ]),
    ];
  },
};

export default nextConfig;
