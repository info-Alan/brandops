import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrandOpsShell from "@/components/BrandOpsShell";
import { BLOG_POSTS, getPostBySlug } from "@/lib/blog";
import { SITE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import styles from "../../brandops.module.css";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found | BrandOps",
      description: "The requested article could not be found.",
      path: `/blog/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${post.title} | BrandOps`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.image}`,
    author: {
      "@type": "Organization",
      name: "BrandOps",
      url: SITE_URL,
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  return (
    <BrandOpsShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className={styles.pageHero}>
        <div className={styles.pageHeroInner}>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-white/55 hover:text-white mb-6"
          >
            ← Back to Blog
          </Link>
          <h1 className={styles.pageTitle}>{post.title}</h1>
          <p className={styles.pageLead}>{post.excerpt}</p>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-white/45">
            By BrandOps
          </p>
        </div>
      </section>

      <section className={styles.sectionDark}>
        <div className={styles.sectionInner}>
          <div className={styles.blogArticleWrap}>
            <div className="relative w-full aspect-[16/9] overflow-hidden mb-10 bg-[#080808]">
              <Image
                src={post.image}
                alt={post.alt}
                fill
                priority
                sizes="760px"
                style={{ objectFit: "cover" }}
              />
            </div>

            {post.content.map((paragraph, idx) => (
              <p key={idx} className={styles.blogParagraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>
    </BrandOpsShell>
  );
}
