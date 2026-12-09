export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://brandops.crudops.com";

export const WHATSAPP_DISPLAY = "+91 73064 97616";
export const WHATSAPP_NUMBER = "917306497616";

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL = buildWhatsAppUrl(
  "Hi BrandOps! I'd like to discuss a branding or advertising project."
);

export const INSTAGRAM_URL =
  "https://www.instagram.com/brandops_?xtok=MXJ4Z2RvM3plYjFkeQ%3D%3D&utm_source=qr";

export const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/brandops_";

export const PORTFOLIO_PDF_URL = "https://crudops.com/brandops-portfolio.pdf";

export const CONTACT_EMAIL = "connect@brandops.live";

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;
