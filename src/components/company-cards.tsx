import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { cx, number } from "@/components/cells";
import type { Dictionary } from "@/i18n/dictionary";
import styles from "@/styles/grid.module.css";

export function CompanyCards({ dict }: { dict: Dictionary }) {
  return dict.hero.portfolio.items.map((item, i) => (
    <a key={item.title} className={cx("card", "action")} href={item.href} target="_blank" rel="noopener noreferrer">
      <Image src={item.image} alt="" fill sizes="(min-width: 1100px) 40vw, 85vw" className={styles.photo} />
      <span className={styles.scan} aria-hidden />
      <p className={styles.label}>
        {number(i)} / {item.tag}
      </p>
      <div className={styles.body}>
        <h2 className={styles.title}>{item.title}</h2>
        <p className={styles.text}>{item.caption}</p>
      </div>
      <span className={styles.foot}>
        {dict.hero.visit} {item.title}
        <ArrowUpRight size={30} strokeWidth={1} aria-hidden />
      </span>
    </a>
  ));
}
