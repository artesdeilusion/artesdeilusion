"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { cx } from "@/components/cells";
import { SITE } from "@/lib/site";
import styles from "@/styles/grid.module.css";

export function CopyCard({ label, title, done }: { label: string; title: string; done: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  return (
    <button type="button" className={cx("card", "action")} onClick={copy} aria-live="polite">
      <span className={styles.label}>{label}</span>
      <span className={styles.body}>
        <span className={styles.title}>{copied ? done : title}</span>
      </span>
      <span className={styles.foot}>
        {SITE.email}
        {copied ? <Check size={30} strokeWidth={1} aria-hidden /> : <Copy size={30} strokeWidth={1} aria-hidden />}
      </span>
    </button>
  );
}
