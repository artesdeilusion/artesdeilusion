import type { Dictionary } from "@/i18n/dictionary";
import { ALLOCATION_WEIGHTS } from "@/lib/site";
import styles from "@/styles/grid.module.css";

/** Joins grid class names: cx("card", "action"). */
export function cx(...names: (string | false | undefined)[]) {
  return names.map((name) => (name ? styles[name] : "")).filter(Boolean).join(" ");
}

export const number = (i: number) => String(i + 1).padStart(2, "0");

/** Numbered label on top; title and an optional paragraph low down. */
export function TextCard({ label, title, body, sentence }: { label: string; title: string; body?: string; sentence?: boolean }) {
  return (
    <article className={styles.card}>
      <p className={styles.label}>{label}</p>
      <div className={styles.body}>
        <h3 className={cx("title", sentence && "sentence")}>{title}</h3>
        {body ? <p className={styles.text}>{body}</p> : null}
      </div>
    </article>
  );
}

/** The four allocation shares in a single card. */
export function AllocationCard({ label, dict }: { label: string; dict: Dictionary }) {
  return (
    <article className={styles.card}>
      <p className={styles.label}>{label}</p>
      <div className={styles.body}>
        <h3 className={styles.title}>{dict.investments.focusTitle}</h3>
        <ul className={styles.shares}>
          {ALLOCATION_WEIGHTS.map((row) => (
            <li key={row.key}>
              <span>{dict.allocation[row.key]}</span>
              <strong>{row.weight}%</strong>
              <span className={styles.track} aria-hidden>
                <span style={{ width: `${row.weight}%` }} />
              </span>
            </li>
          ))}
        </ul>
        <p className={styles.text}>{dict.investments.focusBody}</p>
      </div>
    </article>
  );
}
