"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "@/app/brandops.module.css";

const CLIENT_LOGOS = [
  { name: "Urban Hoardings", src: "/clients/urban-hoardings.png", w: 282, h: 96 },
  { name: "KAD Interior Solutions", src: "/clients/kad.png", w: 325, h: 96 },
  { name: "CrudOps", src: "/clients/crudops.png", w: 530, h: 96 },
  { name: "Cocoon", src: "/clients/cocoon.png", w: 495, h: 96 },
  { name: "JollyNames.ai", src: "/clients/jollynames.png", w: 347, h: 96 },
  { name: "Pickframes", src: "/clients/pickframes.png", w: 337, h: 96 },
  { name: "Ringme", src: "/clients/ringme.png", w: 381, h: 96 },
  { name: "Client Emblem", src: "/clients/emblem.png", w: 51, h: 96 },
  { name: "Client Mark", src: "/clients/fish.png", w: 98, h: 96 },
];

export default function HomeHeroClient() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [viewport, setViewport] = useState({ width: 1440, height: 900 });
  const [scrollY, setScrollY] = useState(0);
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeroReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () =>
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    handleResize();
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const orbOffsetX = (mouse.x / viewport.width - 0.5) * 30;
  const orbOffsetY = (mouse.y / viewport.height - 0.5) * 30;

  return (
    <section className={styles.hero}>
      <div
        className={styles.heroParallax}
        style={{ transform: `translateY(${0.4 * scrollY}px)` }}
      >
        <div
          className={styles.heroSplitGrid}
          style={{
            opacity: heroReady ? 1 : 0,
            transform: heroReady ? "translateY(0)" : "translateY(30px)",
            transition:
              "opacity 0.9s var(--bo-ease-out), transform 0.9s var(--bo-ease-out)",
          }}
        >
          <div>
            <h1 className={styles.heroHeading}>
              BRANDS BUILT
              <br />
              <span className={styles.pageTitleRed}>BEYOND LOGOS.</span>
            </h1>
            <p className={styles.heroSubheading}>
              We build complete brand systems, visual identities, content
              engines, and Meta Ads campaigns for ambitious businesses.
            </p>
          </div>

          <div className={styles.hangingStage} aria-label="BrandOps hanging identity cards">
            {/* Front Card (Matte Obsidian + Official BrandOps Logo) */}
            <div className={styles.hangingAssemblyFront}>
              <div className={styles.hangingCordFront} />
              <div className={styles.hangCardFront}>
                <div className={styles.hangGrommet} />
                <div className="my-auto flex flex-col items-center text-center gap-4">
                  <Image
                    src="/logo/brandops-transparent.png"
                    alt="BrandOps Logo"
                    width={152}
                    height={26}
                    priority
                    style={{ width: "148px", height: "auto" }}
                  />
                  <p className="font-[family-name:var(--bo-font-serif)] italic text-[13px] leading-snug text-white/70">
                    Brand systems,
                    <br />
                    not just logos.
                  </p>
                </div>
              </div>
            </div>

            {/* Back Card (Warm Paper Stock + Editorial Branding Illustration) */}
            <div className={styles.hangingAssemblyBack}>
              <div className={styles.hangingCordBack} />
              <div className={styles.hangCardBack}>
                <div className={styles.hangGrommetLight} />
                <div className="relative flex-1 w-full my-1">
                  <Image
                    src="/hero-card-illustration.webp"
                    alt="Minimalist editorial illustration of a creative designer carrying an oversized crimson fountain pen"
                    fill
                    sizes="200px"
                    style={{
                      objectFit: "contain",
                      mixBlendMode: "multiply",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`${styles.heroClientsWrap} ${
            heroReady ? styles.heroClientsVisible : ""
          }`}
        >
          <div className={styles.heroClientsViewport}>
            <div className={styles.heroClientsTrack}>
              {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
                <Image
                  key={`${logo.name}-${idx}`}
                  src={logo.src}
                  alt={idx < CLIENT_LOGOS.length ? `${logo.name} logo` : ""}
                  aria-hidden={idx >= CLIENT_LOGOS.length}
                  width={logo.w}
                  height={logo.h}
                  className={styles.heroClientLogo}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className={styles.heroOrb}
        style={{
          transform: `translate(calc(-50% + ${orbOffsetX}px), calc(-50% + ${orbOffsetY}px))`,
        }}
      />
    </section>
  );
}
