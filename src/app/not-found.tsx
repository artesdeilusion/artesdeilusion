import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import styles from "@/styles/grid.module.css";

export default function NotFound() {
  return (
    <main className={styles.screen}>
      <div className={styles.head}>
        <h1 className={styles.headline}>Page not found.</h1>
        <Link className={styles.foot} href="/en">
          Back home
          <ArrowUpRight size={22} strokeWidth={1.25} aria-hidden />
        </Link>
      </div>
    </main>
  );
}
