"use client";

import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import Link from "next/link";

export default function FooterClientLinks() {
  const t = useTranslations();
  const pathname = usePathname();

  const locale = pathname.split("/")[1];
  const currentLocale = locale === "en" || locale === "bn" ? locale : "en";

  return (
    <div>
      <h4 className="font-semibold mb-4">{t("footer.links")}</h4>
      <ul className="space-y-2">
        <li>
          <Link
            href={`/${currentLocale}`}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            {t("nav.home")}
          </Link>
        </li>
        <li>
          <Link
            href={`/${currentLocale}/items`}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            {t("nav.items")}
          </Link>
        </li>
        <li>
          <Link
            href={`/${currentLocale}/about`}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            {t("nav.about")}
          </Link>
        </li>
        <li>
          <Link
            href={`/${currentLocale}/terms`}
            className="text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            {t("nav.terms")}
          </Link>
        </li>
      </ul>
    </div>
  );
}
