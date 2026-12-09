import Link from "next/link";
import BrandOpsShell from "@/components/BrandOpsShell";
import styles from "./brandops.module.css";

export default function NotFound() {
  return (
    <BrandOpsShell>
      <section className={styles.pageHero}>
        <div className={styles.pageHeroInner}>
          <div className={styles.pageOverline}>
            <span className={styles.labelLine} />
            <span>404 — Page Not Found</span>
          </div>
          <h1 className={styles.pageTitle}>
            LOST IN THE <span className={styles.pageTitleRed}>GRID.</span>
          </h1>
          <p className={styles.pageLead}>
            The page you are looking for does not exist or has been moved.
          </p>
          <div className={styles.pageHeroActions}>
            <Link href="/" className={styles.primaryBtn}>
              Back to Homepage →
            </Link>
            <Link href="/services" className={styles.secondaryBtn}>
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </BrandOpsShell>
  );
}

