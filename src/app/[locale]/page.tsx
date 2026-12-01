import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { AllocationCard, cx, number, TextCard } from "@/components/cells";
import { CompanyCards } from "@/components/company-cards";
import { Screen } from "@/components/screen";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { SITE } from "@/lib/site";
import styles from "@/styles/grid.module.css";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const { about, investments, investors, rail } = dict;

  const aboutCards = [
    { title: about.whatWeDoTitle, body: about.whatWeDo },
    { title: about.whyAiTitle, body: about.whyAi },
    ...about.pillars,
  ];

  return (
    <main>
      <Screen view="" title={dict.hero.tagline} labels={rail} aside={<p>{dict.hero.subtitle}</p>}>
        <CompanyCards dict={dict} />
      </Screen>

      <Screen view="#about" title={about.title} labels={rail} aside={<p>{about.body}</p>}>
        {aboutCards.map((card, i) => (
          <TextCard key={card.title} label={`${number(i)} / ${about.kicker}`} title={card.title} body={card.body} />
        ))}
      </Screen>

      <Screen view="#investments" title={investments.title} labels={rail} aside={<p>{investments.intro}</p>}>
        {investments.cards.slice(0, 2).map((card, i) => (
          <TextCard key={card.title} label={`${number(i)} / ${investments.kicker}`} title={card.title} body={card.body} />
        ))}
        <AllocationCard label={`03 / ${investments.focusKicker}`} dict={dict} />
        {investments.cards.slice(2).map((card, i) => (
          <TextCard key={card.title} label={`${number(i + 3)} / ${investments.kicker}`} title={card.title} body={card.body} />
        ))}
      </Screen>

      <Screen view="#investors" title={investors.title} labels={rail} aside={<p>{investors.body}</p>}>
        <TextCard label={`01 / ${investors.kicker}`} title={investors.groupTitle} body={investors.groupBody} />
        {investors.points.map((point, i) => (
          <TextCard key={point} sentence label={`${number(i + 1)} / ${investors.deskKicker}`} title={point} />
        ))}
        <a className={cx("card", "action")} href={`mailto:${SITE.email}`}>
          <p className={styles.label}>05 / {investors.requestKicker}</p>
          <div className={styles.body}>
            <h3 className={styles.title}>{investors.ctaTitle}</h3>
            <p className={styles.text}>{investors.ctaBody}</p>
          </div>
          <span className={styles.foot}>
            {investors.write}
            <ArrowUpRight size={30} strokeWidth={1} aria-hidden />
          </span>
        </a>
      </Screen>
    </main>
  );
}

export const instant = false;
