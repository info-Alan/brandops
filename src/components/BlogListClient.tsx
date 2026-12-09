"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "@/app/brandops.module.css";
import { BlogCategory, BlogPost } from "@/lib/blog";

const CATEGORIES: readonly ("All" | BlogCategory)[] = [
  "All",
  "Brand Identity",
  "Brand Strategy",
  "Content Systems",
  "Campaign Design",
];

export default function BlogListClient({ posts }: { posts: BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState<"All" | BlogCategory>(
    "All"
  );

  const filtered =
    activeCategory === "All"
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  const [featured, ...rest] = filtered;

  return (
    <section className={styles.sectionDark}>
      <div className={styles.sectionInner}>
        <div
          className={styles.filterRow}
          role="tablist"
          aria-label="Filter blog articles by topic"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={`${styles.filterBtn} ${
                activeCategory === category ? styles.filterBtnActive : ""
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {featured && (
          <Link href={`/blog/${featured.slug}`} className={styles.blogFeatured}>
            <div className={styles.blogFeaturedImgWrap}>
              <Image
                src={featured.image}
                alt={featured.alt}
                fill
                sizes="(max-width: 860px) 100vw, 600px"
                className={styles.blogCardImg}
              />
            </div>
            <div className={styles.blogFeaturedBody}>
              <div className={styles.blogMeta}>
                Featured · {featured.category} · {featured.readTime}
              </div>
              <h2
                className={styles.blogTitle}
                style={{ fontSize: "clamp(28px, 3vw, 40px)" }}
              >
                {featured.title}
              </h2>
              <p className={styles.blogExcerpt}>{featured.excerpt}</p>
              <span className={styles.blogReadMore}>
                Read Article <span>→</span>
              </span>
            </div>
          </Link>
        )}

        {rest.length > 0 && (
          <div className={styles.blogGrid}>
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={styles.blogCard}
              >
                <div className={styles.blogCardImgWrap}>
                  <Image
                    src={post.image}
                    alt={post.alt}
                    fill
                    sizes="(max-width: 620px) 100vw, (max-width: 960px) 50vw, 33vw"
                    className={styles.blogCardImg}
                  />
                </div>
                <div className={styles.blogCardBody}>
                  <div className={styles.blogMeta}>
                    {post.category} · {post.readTime}
                  </div>
                  <h3 className={styles.blogTitle}>{post.title}</h3>
                  <p className={styles.blogExcerpt}>{post.excerpt}</p>
                  <span className={styles.blogReadMore}>
                    Read Article <span>→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

