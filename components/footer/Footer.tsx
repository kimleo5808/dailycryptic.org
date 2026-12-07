import SocialShare from "@/components/footer/SocialShare";
import { siteConfig } from "@/config/site";
import { Link as I18nLink } from "@/i18n/routing";
import { FooterLink } from "@/types/common";
import { getTranslations } from "next-intl/server";
import Link from "next/link";

export default async function Footer() {
  const t = await getTranslations("Home");
  const tFooter = await getTranslations("Footer");
  const footerLinks: FooterLink[] = tFooter.raw("Links.groups");

  return (
    <footer className="mt-12 w-full border-t border-slate-800 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-x-5 gap-y-8 px-4 py-12 sm:grid-cols-2 sm:px-6 md:grid-cols-4 lg:px-8 xl:grid-cols-[1.45fr_repeat(8,1fr)] xl:gap-x-4">
        {/* About column */}
        <div className="sm:col-span-2 md:col-span-4 xl:col-span-1">
          <h2 className="font-heading text-xl font-bold text-white">
            {siteConfig.name}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
            {t("description")}
          </p>
          <SocialShare />
        </div>

        {/* Footer link groups */}
        {footerLinks.map((section) => (
          <div key={section.title}>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-slate-200">
              {section.title}
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {section.links.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith("/") && !link.useA ? (
                    <I18nLink
                      href={link.href}
                      title={link.name}
                      prefetch={false}
                      className="text-slate-400 transition-colors hover:text-primary"
                      target={link.target || undefined}
                      rel={link.rel || undefined}
                    >
                      {link.name}
                    </I18nLink>
                  ) : (
                    <Link
                      href={link.href}
                      title={link.name}
                      prefetch={false}
                      className="text-slate-400 transition-colors hover:text-primary"
                      target={link.target || undefined}
                      rel={link.rel || undefined}
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-6 text-sm text-slate-500 sm:px-6 md:flex-row lg:px-8">
          <p>
            {tFooter("Copyright", {
              year: new Date().getFullYear(),
              name: siteConfig.name,
            })}
          </p>
          <p className="text-xs text-slate-600">
            Independent puzzle site. dailycryptic publishes original minute cryptic clues and is not affiliated with the Minute Cryptic app or book.
          </p>
        </div>
      </div>
    </footer>
  );
}
