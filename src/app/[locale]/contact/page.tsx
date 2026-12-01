import type { Metadata, ResolvingMetadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { cx } from "@/components/cells";
import { CopyCard } from "@/components/copy-card";
import { Screen } from "@/components/screen";
import { isLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { SITE } from "@/lib/site";
import styles from "@/styles/grid.module.css";

export async function generateMetadata(
  { params }: { params: Promise<{ locale: string }> },
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const dict = getDictionary(locale);
  // Setting openGraph here replaces the parent's, so carry its share image over.
  const images = (await parent).openGraph?.images ?? [];
  return {
    title: dict.nav.contact,
    description: dict.contact.body,
    alternates: { canonical: localePath(locale, "/contact") },
    openGraph: {
      title: `${dict.nav.contact} · ${SITE.name}`,
      description: dict.contact.body,
      url: `${SITE.url}${localePath(locale, "/contact")}`,
      type: "website",
      images,
    },
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const { contact } = dict;

  return (
    <main>
      <Screen
        view=""
        title={contact.title}
        labels={dict.rail}
        aside={
          <>
            <p>{contact.body}</p>
            <p className={styles.note}>{contact.rights}</p>
          </>
        }
      >
        <a className={cx("card", "action")} href={`mailto:${SITE.email}`}>
          <p className={styles.label}>01 / {contact.emailLabel}</p>
          <div className={styles.body}>
            <h2 className={styles.title}>{contact.write}</h2>
          </div>
          <span className={styles.foot}>
            {SITE.email}
            <ArrowUpRight size={30} strokeWidth={1} aria-hidden />
          </span>
        </a>
        <CopyCard label={`02 / ${contact.emailLabel}`} title={contact.copy} done={contact.copied} />
        <a className={cx("card", "action")} href="https://finance.artesdeilusion.com">
          <p className={styles.label}>03 / {contact.financeLabel}</p>
          <div className={styles.body}>
            <h2 className={styles.title}>{contact.finance}</h2>
          </div>
          <span className={styles.foot}>
            finance.{SITE.host}
            <ArrowUpRight size={30} strokeWidth={1} aria-hidden />
          </span>
        </a>
      </Screen>
    </main>
  );
}

export const instant = false;
