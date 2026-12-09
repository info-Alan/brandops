"use client";

import { FormEvent, useState } from "react";
import styles from "@/app/brandops.module.css";
import { WhatsAppIcon } from "@/components/BrandOpsShell";
import { buildWhatsAppUrl, WHATSAPP_DISPLAY } from "@/lib/constants";

const SERVICE_OPTIONS = [
  "Brand Identity",
  "Brand Strategy",
  "Social Media & Content",
  "Meta Ads & Campaigns",
];

export default function ContactFormClient() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "Brand Identity",
  ]);
  const [brief, setBrief] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service]
    );
  };

  const composeWhatsAppMessage = () => {
    const servicesText =
      selectedServices.length > 0 ? selectedServices.join(", ") : "General";
    const lines = [
      "Hi BrandOps!",
      name ? `Name: ${name}` : "",
      company ? `Brand / Company: ${company}` : "",
      email ? `Email: ${email}` : "",
      `Interested in: ${servicesText}`,
      brief ? `Brief: ${brief}` : "",
    ].filter(Boolean);
    return lines.join("\n");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const url = buildWhatsAppUrl(composeWhatsAppMessage());
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={`${styles.formCard} ${styles.revealEl}`}>
      <h2 className={styles.editorialHeadingDark}>Project Inquiry</h2>
      <p className={styles.bodyCopyDark} style={{ marginTop: "10px" }}>
        Share your branding, advertising, or Meta Ads requirements and launch
        your brief straight into WhatsApp.
      </p>

      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="contact-name" className={styles.formLabel}>
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className={styles.formInput}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="contact-company" className={styles.formLabel}>
            Brand / Company
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your business name"
            className={styles.formInput}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="contact-email" className={styles.formLabel}>
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={styles.formInput}
          />
        </div>

        <div className={styles.formGroup}>
          <span className={styles.formLabel}>What do you need?</span>
          <div className={styles.interestPills}>
            {SERVICE_OPTIONS.map((service) => {
              const active = selectedServices.includes(service);
              return (
                <button
                  key={service}
                  type="button"
                  onClick={() => toggleService(service)}
                  className={`${styles.interestPill} ${
                    active ? styles.interestPillActive : ""
                  }`}
                >
                  {service}
                </button>
              );
            })}
          </div>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="contact-brief" className={styles.formLabel}>
            Project Brief *
          </label>
          <textarea
            id="contact-brief"
            required
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="Tell us about your brand, location, timeline, and goals..."
            className={styles.formTextarea}
          />
        </div>

        <div className={styles.formActions}>
          <button type="submit" className={styles.primaryBtn}>
            <WhatsAppIcon size={16} />
            Send Brief via WhatsApp →
          </button>
        </div>

        {submitted && (
          <div className={styles.formNotice}>
            Your brief has been formatted for WhatsApp ({WHATSAPP_DISPLAY}). If
            a new tab didn&apos;t open automatically,{" "}
            <a
              href={buildWhatsAppUrl(composeWhatsAppMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-white"
            >
              click here to open WhatsApp
            </a>
            .
          </div>
        )}
      </form>
    </div>
  );
}

