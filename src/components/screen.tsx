"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionary";
import { NAV_HREFS } from "@/lib/site";
import { useHash } from "@/lib/use-hash";
import styles from "@/styles/grid.module.css";

/** One full screen of cards. Only the one matching the URL hash is shown. */
export function Screen({
  view,
  title,
  aside,
  labels,
  children,
}: {
  /** "" is the default screen; the others match a menu hash. */
  view: string;
  title: string;
  aside: ReactNode;
  labels: Dictionary["rail"];
  children: ReactNode;
}) {
  const hash = useHash();
  const active = view === (NAV_HREFS.some((item) => item.href === hash) ? hash : "");
  const Heading = view ? "h2" : "h1";
  const rail = useRef<HTMLDivElement>(null);
  // Buttons stay hidden when every card is already visible.
  const [edge, setEdge] = useState({ start: true, end: true });

  const measure = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    const next = { start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 };
    setEdge((last) => (last.start === next.start && last.end === next.end ? last : next));
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure]);

  const move = (direction: 1 | -1) => {
    const card = rail.current?.firstElementChild as HTMLElement | null | undefined;
    if (card) rail.current?.scrollBy({ left: direction * (card.offsetWidth + 1), behavior: "smooth" });
  };

  return (
    <section className={styles.screen} hidden={!active}>
      <div className={styles.head}>
        <Heading className={styles.headline}>{title}</Heading>
        <div className={styles.aside}>
          {aside}
          {edge.start && edge.end ? null : (
            <div className={styles.controls}>
              <button type="button" aria-label={labels.previous} disabled={edge.start} onClick={() => move(-1)}>
                <ArrowLeft size={20} strokeWidth={1.25} aria-hidden />
              </button>
              <button type="button" aria-label={labels.next} disabled={edge.end} onClick={() => move(1)}>
                <ArrowRight size={20} strokeWidth={1.25} aria-hidden />
              </button>
            </div>
          )}
        </div>
      </div>
      <div ref={rail} className={styles.rail} onScroll={measure}>
        {children}
      </div>
    </section>
  );
}
