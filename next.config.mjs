import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();
initOpenNextCloudflareForDev();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: process.env.NEXT_PUBLIC_OPTIMIZED_IMAGES !== "true",
    remotePatterns: [
      ...(process.env.R2_PUBLIC_URL
        ? [
            {
              hostname: process.env.R2_PUBLIC_URL.replace("https://", ""),
            },
          ]
        : []),
    ],
  },
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? {
            exclude: ["error"],
          }
        : false,
  },
  async headers() {
    return [
      {
        source: "/:all*(svg|jpg|jpeg|png|webp|gif|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Legacy generic paths
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/terms", destination: "/terms-of-service", permanent: true },

      // Legacy short aliases
      { source: "/today", destination: "/minute-cryptic-today", permanent: true },
      { source: "/archive", destination: "/minute-cryptic", permanent: true },
      { source: "/hints", destination: "/minute-cryptic", permanent: true },
      { source: "/answers", destination: "/minute-cryptic", permanent: true },
      { source: "/faq", destination: "/minute-cryptic-faq", permanent: true },
      {
        source: "/how-to-play",
        destination: "/how-to-play-minute-cryptic",
        permanent: true,
      },
      {
        source: "/strategy",
        destination: "/how-to-play-minute-cryptic",
        permanent: true,
      },
      {
        source: "/tips",
        destination: "/how-to-play-minute-cryptic",
        permanent: true,
      },
      { source: "/archive/:date", destination: "/minute-cryptic/:date", permanent: true },

      // Legacy Strands aliases
      { source: "/nyt-strands-hint", destination: "/strands-hint-today", permanent: true },
      { source: "/strands-hint-archive", destination: "/strands-hint", permanent: true },
      {
        source: "/strands-hint-faq",
        destination: "/strands-hint-today#faq",
        permanent: true,
      },
      {
        source: "/how-to-play-strands",
        destination: "/strands-hint-today#how-to-play",
        permanent: true,
      },
      { source: "/:locale/strands-hint-archive", destination: "/:locale/strands-hint", permanent: true },
      {
        source: "/:locale/strands-hint-faq",
        destination: "/:locale/strands-hint-today#faq",
        permanent: true,
      },
      {
        source: "/:locale/how-to-play-strands",
        destination: "/:locale/strands-hint-today#how-to-play",
        permanent: true,
      },
      {
        source: "/blog/strands-strategies-guide",
        destination: "/blog/strands-spangram-patterns",
        permanent: true,
      },
      {
        source: "/blog/common-strands-patterns",
        destination: "/blog/strands-spangram-patterns",
        permanent: true,
      },
      {
        source: "/blog/beginners-guide-strands",
        destination: "/strands-hint-today",
        permanent: true,
      },
      // Previous broken redirect targets (kept so cached 301s never hit 404)
      {
        source: "/blog/minute-cryptic-strategy-guide",
        destination: "/blog/minute-cryptic-tips",
        permanent: true,
      },
      {
        source: "/blog/common-minute-cryptic-patterns",
        destination: "/cryptic-clue-types",
        permanent: true,
      },
      {
        source: "/blog/minute-cryptic-beginner-guide",
        destination: "/cryptic-crossword-for-beginners",
        permanent: true,
      },

      // Locale aliases: English
      { source: "/en/today", destination: "/en/minute-cryptic-today", permanent: true },
      { source: "/en/archive", destination: "/en/minute-cryptic", permanent: true },
      { source: "/en/hints", destination: "/en/minute-cryptic", permanent: true },
      { source: "/en/answers", destination: "/en/minute-cryptic", permanent: true },
      { source: "/en/faq", destination: "/en/minute-cryptic-faq", permanent: true },
      {
        source: "/en/how-to-play",
        destination: "/en/how-to-play-minute-cryptic",
        permanent: true,
      },
      {
        source: "/en/strategy",
        destination: "/en/how-to-play-minute-cryptic",
        permanent: true,
      },
      {
        source: "/en/tips",
        destination: "/en/how-to-play-minute-cryptic",
        permanent: true,
      },
      {
        source: "/en/archive/:date",
        destination: "/en/minute-cryptic/:date",
        permanent: true,
      },
      { source: "/en/strands-hint-archive", destination: "/en/strands-hint", permanent: true },
      {
        source: "/en/strands-hint-faq",
        destination: "/en/strands-hint-today#faq",
        permanent: true,
      },
      {
        source: "/en/how-to-play-strands",
        destination: "/en/strands-hint-today#how-to-play",
        permanent: true,
      },
      {
        source: "/en/blog/strands-strategies-guide",
        destination: "/en/blog/strands-spangram-patterns",
        permanent: true,
      },
      {
        source: "/en/blog/common-strands-patterns",
        destination: "/en/blog/strands-spangram-patterns",
        permanent: true,
      },
      {
        source: "/en/blog/beginners-guide-strands",
        destination: "/en/strands-hint-today",
        permanent: true,
      },
      {
        source: "/en/blog/minute-cryptic-strategy-guide",
        destination: "/en/blog/minute-cryptic-tips",
        permanent: true,
      },
      {
        source: "/en/blog/common-minute-cryptic-patterns",
        destination: "/en/cryptic-clue-types",
        permanent: true,
      },
      {
        source: "/en/blog/minute-cryptic-beginner-guide",
        destination: "/en/cryptic-crossword-for-beginners",
        permanent: true,
      },

      // Locale aliases: Spanish routes to default English content
      { source: "/es", destination: "/", permanent: true },
      { source: "/es/hints", destination: "/minute-cryptic", permanent: true },
      { source: "/es/answers", destination: "/minute-cryptic", permanent: true },
      { source: "/es/archive", destination: "/minute-cryptic", permanent: true },
      { source: "/es/archive/:date", destination: "/minute-cryptic/:date", permanent: true },
      { source: "/es/faq", destination: "/minute-cryptic-faq", permanent: true },
      { source: "/es/about", destination: "/about", permanent: true },
      { source: "/es/contact", destination: "/contact", permanent: true },
      { source: "/es/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/es/terms", destination: "/terms-of-service", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          destination: "/en",
        },
        {
          source: "/minute-cryptic/:date",
          destination: "/en/minute-cryptic/:date",
        },
        {
          source: "/daily-solution/:date",
          destination: "/en/daily-solution/:date",
        },
        {
          source: "/connections-hint/:date",
          destination: "/en/connections-hint/:date",
        },
        {
          source: "/strands-hint/:date",
          destination: "/en/strands-hint/:date",
        },
        {
          source: "/wordle-answer/:date",
          destination: "/en/wordle-answer/:date",
        },
        {
          source: "/spelling-bee-answers/:date",
          destination: "/en/spelling-bee-answers/:date",
        },
        {
          source: "/pips-answers/:date",
          destination: "/en/pips-answers/:date",
        },
        {
          source: "/letter-boxed-answers/:date",
          destination: "/en/letter-boxed-answers/:date",
        },
        {
          source: "/cryptic-clue-types/:type",
          destination: "/en/cryptic-clue-types/:type",
        },
        {
          source: "/5-letter-words/:mode",
          destination: "/en/5-letter-words/:mode",
        },
        {
          source: "/5-letter-words/:mode/:letter",
          destination: "/en/5-letter-words/:mode/:letter",
        },
        {
          source: "/blog/:slug",
          destination: "/en/blog/:slug",
        },
        {
          source: "/linkedin-queens-answer/:date",
          destination: "/en/linkedin-queens-answer/:date",
        },
        {
          source: "/linkedin-zip-answer/:date",
          destination: "/en/linkedin-zip-answer/:date",
        },
        {
          source: "/linkedin-tango-answer/:date",
          destination: "/en/linkedin-tango-answer/:date",
        },
        {
          source: "/linkedin-pinpoint-answer/:date",
          destination: "/en/linkedin-pinpoint-answer/:date",
        },
        {
          source: "/linkedin-crossclimb-answer/:date",
          destination: "/en/linkedin-crossclimb-answer/:date",
        },
        {
          source:
            "/:path((?!en(?:/|$)|api(?:/|$)|_next(?:/|$)|_vercel(?:/|$)|.*\\..*).*)",
          destination: "/en/:path",
        },
      ],
    };
  },
};

export default withNextIntl(nextConfig);
