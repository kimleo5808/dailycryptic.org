import GoogleAdsense from "@/app/GoogleAdsense";
import GoogleAnalytics from "@/app/GoogleAnalytics";
import PlausibleAnalytics from "@/app/PlausibleAnalytics";
import { jetbrainsMono, outfit, plusJakarta } from "@/app/fonts/site";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BASE_URL, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import "@/styles/globals.css";
import "@/styles/loading.css";
import { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Críptico del Día — Juego Diario de Acertijos Crípticos | dailycryptic",
    template: "%s | dailycryptic",
  },
  description:
    "Juega gratis al críptico del día en español. Resuelve un acertijo críptico diario con pistas progresivas, modo ilimitado y archivo completo sin registro.",
  icons: siteConfig.icons,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColors,
};

const ES_NAV_LINKS = [
  { name: "Hoy", href: "/es" },
  { name: "Ilimitado", href: "/es/ilimitado" },
  { name: "Archivo", href: "/es/archivo" },
  { name: "Cómo jugar", href: "/es/como-jugar" },
];

export default function SpanishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const year = new Date().getFullYear();

  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background flex flex-col antialiased",
          outfit.variable,
          plusJakarta.variable,
          jetbrainsMono.variable,
          "font-body"
        )}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme={siteConfig.defaultNextTheme}
          enableSystem
        >
          <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-900 px-4 py-3 sm:px-6">
            <nav className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-5">
                <Link
                  href="/es"
                  className="flex flex-shrink-0 items-center space-x-2 font-bold"
                >
                  <Image
                    src="/logo.png"
                    alt={siteConfig.name}
                    width={28}
                    height={28}
                    className="rounded-md"
                  />
                  <span className="font-heading text-lg font-bold text-white">
                    Críptico del Día
                  </span>
                </Link>

                <div className="hidden h-5 w-px bg-slate-700 sm:block" />

                <div className="flex flex-wrap items-center gap-3 sm:gap-5">
                  {ES_NAV_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-sm font-medium text-slate-200 transition hover:text-white"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Link
                  href="/"
                  hrefLang="en"
                  className="rounded-md border border-slate-700 px-2.5 py-1 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 hover:text-white"
                  title="Switch to English"
                >
                  EN
                </Link>
                <ThemeToggle />
              </div>
            </nav>
          </header>

          <main className="flex-1 flex flex-col items-center">{children}</main>

          <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
            <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
              <div className="grid gap-8 sm:grid-cols-3">
                <div>
                  <p className="font-heading text-base font-bold text-white">
                    Críptico del Día (Español)
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Un acertijo críptico original cada día en español, con pistas
                    progresivas, archivo gratuito y modo infinito sin registro.
                  </p>
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">Jugar y aprender</p>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li>
                      <Link href="/es" className="hover:text-white">
                        Críptico de hoy
                      </Link>
                    </li>
                    <li>
                      <Link href="/es/ilimitado" className="hover:text-white">
                        Críptico ilimitado
                      </Link>
                    </li>
                    <li>
                      <Link href="/es/archivo" className="hover:text-white">
                        Archivo de crípticos
                      </Link>
                    </li>
                    <li>
                      <Link href="/es/como-jugar" className="hover:text-white">
                        Cómo jugar críptico
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">Sitio</p>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li>
                      <Link href="/" hrefLang="en" className="hover:text-white">
                        English version (Minute Cryptic)
                      </Link>
                    </li>
                    <li>
                      <Link href="/about" className="hover:text-white">
                        Acerca de dailycryptic
                      </Link>
                    </li>
                    <li>
                      <Link href="/privacy-policy" className="hover:text-white">
                        Política de privacidad
                      </Link>
                    </li>
                    <li>
                      <Link href="/terms-of-service" className="hover:text-white">
                        Términos de uso
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-800 pt-6 text-xs text-slate-400">
                <p>
                  © {year} {siteConfig.name}. Todos los derechos reservados. Sitio
                  independiente de pasatiempos y acertijos crípticos en español e
                  inglés.
                </p>
              </div>
            </div>
          </footer>
        </ThemeProvider>

        {process.env.NODE_ENV === "development" ? null : (
          <>
            <GoogleAnalytics />
            <GoogleAdsense />
            <PlausibleAnalytics />
          </>
        )}
      </body>
    </html>
  );
}
