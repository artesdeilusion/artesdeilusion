"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";
import { NAV_HREFS, SITE } from "@/lib/site";
import { useHash } from "@/lib/use-hash";
import styles from "@/styles/site.module.css";

/** Plain anchors: a native hash change is what swaps the cards. */
export function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const hash = useHash();
  const pathname = usePathname();

  // A menu click always starts the new view from the top.
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [hash]);

  return (
    <header className={styles.top}>
      <nav className={styles.header} aria-label="Primary">
        <a className={styles.brand} href={`${localePath(locale)}#`}>
          <Image src="/logo.png" alt="" width={28} height={28} priority />
          {SITE.name}
        </a>
        {NAV_HREFS.map((item) => (
          <a
            key={item.href}
            href={localePath(locale, item.href)}
            // Hash entries are views of the home page; the others are pages of their own.
            aria-current={hash === item.href || pathname === localePath(locale, item.href) ? "page" : undefined}
          >
            {dict.nav[item.key]}
          </a>
        ))}
      </nav>
    </header>
  );
}
