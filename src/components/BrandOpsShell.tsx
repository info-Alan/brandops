"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import styles from "@/app/brandops.module.css";
import {
  CONTACT_EMAIL,
  CRUDOPS_URL,
  INSTAGRAM_PROFILE_URL,
  INSTAGRAM_URL,
  NAV_ITEMS,
  PORTFOLIO_PDF_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/constants";
import { SERVICES_DATA, SUBMENU_SERVICES } from "@/lib/services";
import CookieConsent from "@/components/CookieConsent";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  life: number;
  maxLife: number;
}

export function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.5c.3 1.7 1.7 3.1 3.4 3.4l1-.8c.2-.2.5-.2.7 0l1.1.8c.2.2.3.5.1.8-.4.7-1.1 1.2-1.9 1.2-2.7 0-5.4-2.7-5.4-5.4 0-.8.5-1.5 1.2-1.9.3-.2.6-.1.8.1l.8 1.1c.2.2.2.5 0 .7l-.8 1z" />
    </svg>
  );
}

export function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

export default function BrandOpsShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const [cursorPos, setCursorPos] = useState({ x: -200, y: -200 });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dockExpanded, setDockExpanded] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });

      if (canvasRef.current && Math.random() > 0.7) {
        particlesRef.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2 - 1,
          size: Math.random() * 3 + 1,
          opacity: 1,
          color: Math.random() > 0.5 ? "#e8001a" : "#ffffff",
          life: 0,
          maxLife: 60 + Math.random() * 40,
        });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particlesRef.current = particlesRef.current.filter(
        (p) => p.life < p.maxLife
      );

      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.02;
        p.life++;
        p.opacity = 1 - p.life / p.maxLife;

        ctx.save();
        ctx.globalAlpha = 0.8 * p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, 2 * Math.PI);
        ctx.fill();
        ctx.restore();
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(`.${styles.revealEl}`);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.revealed);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <div className={styles.root}>
        <div
          className={styles.cursor}
          style={{
            transform: `translate(${cursorPos.x - 12}px, ${cursorPos.y - 12}px)`,
          }}
        />
        <div
          className={styles.cursorTrail}
          style={{
            transform: `translate(${cursorPos.x - 4}px, ${cursorPos.y - 4}px)`,
          }}
        />

        <canvas ref={canvasRef} className={styles.canvas} />
        <div className={styles.noise} />

        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <Link href="/" className={styles.headerBrand} aria-label="BrandOps Home">
              <Image
                src="/logo/brandops-transparent.png"
                alt="BrandOps"
                width={140}
                height={24}
                priority
                className={styles.headerLogoImg}
              />
            </Link>

            <nav className={styles.navLinks} aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (item.href === "/services") {
                  return (
                    <div key={item.href} className={styles.navDropdownWrap}>
                      <Link
                        href={item.href}
                        className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""
                          }`}
                      >
                        {item.label}
                      </Link>
                      <div className={styles.navSubmenu} role="menu">
                        {SUBMENU_SERVICES.map((srv) => (
                          <Link
                            key={srv.slug}
                            href={`/services/${srv.slug}`}
                            className={styles.navSubmenuItem}
                            role="menuitem"
                          >
                            <span>{srv.shortTitle}</span>
                            <span className={styles.navSubmenuNum}>
                              {srv.num}
                            </span>
                          </Link>
                        ))}
                        <Link
                          href="/services"
                          className={styles.navSubmenuAll}
                          role="menuitem"
                        >
                          <span>View All Services</span>
                          <span>→</span>
                        </Link>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""
                      }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={CRUDOPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.navLink} ${styles.navLinkYellow}`}
                title="CrudOps — Custom Software Development & Cloud Engineering"
              >
                CrudOps ↗
              </a>
            </nav>

            <div className={styles.headerActions}>
              <a
                href={PORTFOLIO_PDF_URL}
                download="BrandOps-Portfolio.pdf"
                className={styles.portfolioBtn}
              >
                Portfolio
              </a>

              <button
                type="button"
                className={styles.mobileMenuBtn}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                <span
                  className={`${styles.menuBar} ${mobileMenuOpen ? styles.menuBarTopOpen : ""
                    }`}
                />
                <span
                  className={`${styles.menuBar} ${mobileMenuOpen ? styles.menuBarBottomOpen : ""
                    }`}
                />
              </button>
            </div>
          </div>
        </header>

        {mobileMenuOpen && (
          <div className={styles.mobileDrawer}>
            <nav className={styles.mobileDrawerNav} aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ""
                      }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={CRUDOPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className={`${styles.mobileNavLink} ${styles.navLinkYellow}`}
                title="CrudOps — Custom Software Development & Cloud Engineering"
              >
                CrudOps ↗
              </a>
            </nav>
            <div className={styles.mobileDrawerMeta}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mobileWaCta}
              >
                <WhatsAppIcon size={16} />
                Chat on WhatsApp ({WHATSAPP_DISPLAY})
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mobileIgCta}
              >
                <InstagramIcon size={16} />
                @brandops_
              </a>
            </div>
          </div>
        )}

        <main>{children}</main>

        {/* Footer */}
        <footer className={styles.footer}>
          <div className={styles.footerInner}>
            <div className={styles.footerLeft}>
              <Link href="/" aria-label="BrandOps Home">
                <Image
                  src="/logo/brandops-transparent.png"
                  alt="BrandOps"
                  width={132}
                  height={22}
                  style={{ width: "132px", height: "auto" }}
                />
              </Link>
              <span className={styles.footerBy}>
                Supported by{" "}
                <a
                  href={CRUDOPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 hover:text-white underline underline-offset-4 transition-colors"
                >
                  CrudOps
                </a>
              </span>
              <p className={styles.footerCenter}>
                Brand systems, not just logos — crafted in Kochi, Kerala for
                ambitious brands worldwide.
              </p>
            </div>

            <div>
              <div className={styles.footerColTitle}>Explore</div>
              <div className={styles.footerColList}>
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={styles.footerSocial}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className={styles.footerColTitle}>Services</div>
              <div className={styles.footerColList}>
                {SERVICES_DATA.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className={styles.footerSocial}
                  >
                    {srv.shortTitle}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div className={styles.footerColTitle}>Connect</div>
              <div className={styles.footerRight}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerSocial}
                >
                  WhatsApp · {WHATSAPP_DISPLAY}
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className={styles.footerSocial}
                >
                  {CONTACT_EMAIL}
                </a>
                <a
                  href={INSTAGRAM_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerSocial}
                >
                  Instagram · @brandops_
                </a>
                <a
                  href={CRUDOPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.footerSocial}
                >
                  CrudOps · Software &amp; Cloud ↗
                </a>
              </div>
            </div>
          </div>

          <div className={styles.footerDivider} />

          <div className={styles.footerBottom}>
            <span>
              © 2026 BrandOps — Supported by{" "}
              <a
                href={CRUDOPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/75 hover:text-white underline underline-offset-4 transition-colors"
              >
                CrudOps
              </a>
            </span>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-white transition-colors"
              >
                Terms &amp; Conditions
              </Link>
              <Link
                href="/cookie-policy"
                className="hover:text-white transition-colors"
              >
                Cookie Policy
              </Link>
            </div>
            <span>Kochi, Kerala · India</span>
          </div>
        </footer>
      </div>

      <CookieConsent />

      {/* Floating Contact Pill Dock */}
      <div aria-label="Quick Contact" className={styles.floatingRoot}>
        {dockExpanded ? (
          <div className={styles.floatingPillBar}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat on WhatsApp (${WHATSAPP_DISPLAY})`}
              title="WhatsApp"
              className={styles.floatingPillAction}
            >
              <WhatsAppIcon size={18} />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow @brandops_ on Instagram"
              title="Instagram"
              className={styles.floatingPillAction}
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              aria-label={`Email ${CONTACT_EMAIL}`}
              title="Email"
              className={styles.floatingPillAction}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
            <span className={styles.floatingPillDivider} aria-hidden="true" />
            <button
              type="button"
              onClick={() => setDockExpanded(false)}
              aria-label="Collapse quick contact bar"
              className={styles.floatingPillClose}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setDockExpanded(true)}
            aria-label="Open quick contact options"
            className={styles.floatingPillCollapsed}
          >
            <WhatsAppIcon size={20} />
          </button>
        )}
      </div>
    </>
  );
}

