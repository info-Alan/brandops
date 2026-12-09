"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "@/app/brandops.module.css";
import { InstagramIcon, WhatsAppIcon } from "@/components/BrandOpsShell";
import { buildWhatsAppUrl, INSTAGRAM_URL } from "@/lib/constants";

export interface PortfolioWork {
  id: string;
  title: string;
  alt: string;
  discipline: string;
  layout: "panoramic" | "moodboard" | "poster";
  image: string;
  width: number;
  height: number;
}

export default function PortfolioGridClient({
  works,
}: {
  works: PortfolioWork[];
}) {
  const [lightboxItem, setLightboxItem] = useState<PortfolioWork | null>(null);

  const panoramicItems = works.filter((item) => item.layout === "panoramic");
  const moodboardItems = works.filter((item) => item.layout === "moodboard");
  const portraitItems = works.filter((item) => item.layout === "poster");

  return (
    <>
      <section className={styles.sectionDark}>
        <div className={styles.sectionInner}>

          {panoramicItems.length > 0 && (
            <div className={`${styles.panoramicGrid} mb-6`}>
              {panoramicItems.map((study) => (
                <button
                  key={study.id}
                  type="button"
                  onClick={() => setLightboxItem(study)}
                  className={styles.caseCard}
                  style={{ padding: 0, cursor: "pointer", display: "block" }}
                  aria-label={`Preview ${study.title}`}
                >
                  <div className={styles.caseImageWrap}>
                    <Image
                      src={study.image}
                      alt={study.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 50vw"
                      className={styles.caseImage}
                    />
                  </div>
                </button>
              ))}
            </div>
          )}

          {moodboardItems.length > 0 && (
            <div className={`${styles.moodboardGrid} mb-6`}>
              {moodboardItems.map((board) => (
                <button
                  key={board.id}
                  type="button"
                  onClick={() => setLightboxItem(board)}
                  className={styles.caseCard}
                  style={{ padding: 0, cursor: "pointer", display: "block" }}
                  aria-label={`Preview ${board.title}`}
                >
                  <div className={styles.moodboardImageWrap}>
                    <Image
                      src={board.image}
                      alt={board.alt}
                      fill
                      sizes="(max-width: 620px) 100vw, (max-width: 960px) 50vw, 33vw"
                      className={styles.caseImage}
                    />
                  </div>
                </button>
              ))}
            </div>
          )}

          {portraitItems.length > 0 && (
            <div className={styles.feedGrid}>
              {portraitItems.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setLightboxItem(post)}
                  className={styles.feedCard}
                  aria-label={`Preview ${post.title}`}
                >
                  <div className={styles.feedThumbWrap}>
                    <Image
                      src={post.image}
                      alt={post.alt}
                      fill
                      sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 33vw"
                      className={styles.feedThumbImg}
                    />
                  </div>
                </button>
              ))}
            </div>
          )}

          <div className="mt-12 flex flex-wrap gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryBtn}
            >
              <InstagramIcon size={16} />
              View All Posts on @brandops_ ↗
            </a>
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div
          className={styles.lightboxOverlay}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.lightboxClose}
              aria-label="Close preview"
              onClick={() => setLightboxItem(null)}
            >
              ×
            </button>
            <div
              className={styles.lightboxImgWrap}
              style={{
                aspectRatio: `${lightboxItem.width} / ${lightboxItem.height}`,
              }}
            >
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                fill
                sizes="960px"
                style={{ objectFit: "contain" }}
              />
            </div>
            <div className={styles.lightboxFooter}>
              <h3 className={styles.caseTitle}>{lightboxItem.title}</h3>
              <a
                href={buildWhatsAppUrl(
                  `Hi BrandOps! I'd like to discuss a project similar to "${lightboxItem.title}".`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                <WhatsAppIcon size={15} />
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

