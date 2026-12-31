"use client";

import { useState, useEffect, useCallback, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Calendar,
  Check,
  Sparkles,
  Copy,
  Share2,
  MessageCircle,
  Crown,
  BookOpen,
} from "lucide-react";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import { getCategoryLabel, type BlogArticle } from "@/data/blogArticles";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface BlogArticleClientProps {
  article: BlogArticle;
  related: readonly BlogArticle[];
}

export default function BlogArticleClient({
  article,
  related,
}: BlogArticleClientProps) {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  const [activeSectionId, setActiveSectionId] = useState(
    article.sections[0]?.id ?? ""
  );
  const [copiedUrl, setCopiedUrl] = useState(false);

  const canonicalUrl = `${BRAND.domain}/blog/${article.slug}`;
  const trialMessage = isRtl
    ? `أهلاً متحكم، قرأت مقال "${article.titleAr}" وعايز أجرب 14 يوم مجاناً`
    : `Hello Mot7km, I read "${article.titleEn}" and want to try the 14-day free trial`;

  const shareText = isRtl
    ? `${article.titleAr} — ${canonicalUrl}`
    : `${article.titleEn} — ${canonicalUrl}`;

  useEffect(() => {
    const ids = article.sections.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.05 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [article.sections]);

  const handleCopyUrl = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  }, [canonicalUrl]);

  const handleTrialClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(trialMessage, refCode);
      }
    },
    [trialMessage]
  );

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] bg-transparent text-text-primary flex flex-col"
    >
      <article className="relative pt-12 sm:pt-16 pb-16 sm:pb-20 overflow-x-clip">
        {/* Soft Ambient Top Studio Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[92%] max-w-[1040px] h-[440px] -z-10"
          style={{
            background:
              "radial-gradient(ellipse 60% 54% at 50% 18%, rgba(24, 138, 194, 0.18) 0%, rgba(20, 184, 166, 0.06) 50%, transparent 76%)",
          }}
        />

        <ResponsiveContainer size="default">
          {/* Breadcrumb + Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7 sm:mb-8">
            <nav
              aria-label={isRtl ? "مسار الصفحة" : "Breadcrumb"}
              className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]"
            >
              <Link href="/" className="hover:text-white transition-colors">
                {isRtl ? "الرئيسية" : "Home"}
              </Link>
              <span aria-hidden="true" className="opacity-35">
                /
              </span>
              <Link href="/blog" className="hover:text-white transition-colors">
                {isRtl ? "المدونة" : "Blog"}
              </Link>
              <span aria-hidden="true" className="opacity-35">
                /
              </span>
              <span className="text-[var(--sky-soft)] font-semibold">
                {getCategoryLabel(article.category, isRtl)}
              </span>
            </nav>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.10] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors"
            >
              {isRtl ? (
                <ArrowRight size={13.5} aria-hidden="true" />
              ) : (
                <ArrowLeft size={13.5} aria-hidden="true" />
              )}
              <span>{isRtl ? "كل المقالات" : "All Guides"}</span>
            </Link>
          </div>

          {/* Article Hero Header */}
          <motion.header
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="max-w-4xl mb-8 sm:mb-10"
          >
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-[var(--text-muted)] mb-4">
              <span className="px-3 py-1 rounded-full bg-[#38BDF8]/14 border border-[#38BDF8]/32 font-semibold text-[#7DD3FC]">
                {getCategoryLabel(article.category, isRtl)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} aria-hidden="true" />
                <LtrNumber variant="display">{article.readMin}</LtrNumber>{" "}
                {isRtl ? "دقائق قراءة" : "min read"}
              </span>
              <span aria-hidden="true" className="opacity-30">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={13} aria-hidden="true" />
                <LtrNumber>{article.publishedAt}</LtrNumber>
              </span>
            </div>

            <h1
              className={`font-display font-extrabold text-[clamp(1.75rem,3.4vw,2.85rem)] heading-metallic mb-4 ${
                isRtl
                  ? "leading-[1.26] tracking-normal"
                  : "leading-[1.12] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? article.titleAr : article.titleEn}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[var(--text-secondary)] leading-[1.75] max-w-[65ch]">
              {isRtl ? article.excerptAr : article.excerptEn}
            </p>
          </motion.header>

          {/* Framed Cover Image */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="mb-10 sm:mb-12"
          >
            <SpotlightCard
              variant="sky"
              radiusClass="rounded-[26px]"
              innerRadiusClass="rounded-[24.5px]"
            >
              <div className="relative aspect-[1200/630] w-full overflow-hidden bg-[#040813]">
                <Image
                  src={article.image}
                  alt={isRtl ? article.titleAr : article.titleEn}
                  width={1200}
                  height={630}
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 1120px"
                  className="w-full h-full object-cover"
                />
              </div>
            </SpotlightCard>
          </motion.div>

          {/* 12-Column Reading Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-start">
            {/* Main Article Body (8 cols) */}
            <div className="lg:col-span-8 space-y-8 sm:space-y-10 min-w-0">
              {/* Key Takeaways Box */}
              <SpotlightCard
                variant="sky"
                radiusClass="rounded-[22px]"
                innerRadiusClass="rounded-[20.5px]"
                innerClassName="p-5 sm:p-6"
              >
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 text-xs font-display font-bold text-[#7DD3FC] mb-3.5">
                    <Sparkles size={14} aria-hidden="true" />
                    <span>{isRtl ? "أهم ما ستتعلمه" : "Key Takeaways"}</span>
                  </div>
                  <ul className="space-y-2.5">
                    {(isRtl ? article.takeawaysAr : article.takeawaysEn).map(
                      (point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]/92 leading-[1.7]"
                        >
                          <span className="mt-1 w-5 h-5 rounded-full bg-[var(--growth-teal)]/18 border border-[var(--teal-soft)]/40 text-[var(--teal-soft)] flex items-center justify-center shrink-0">
                            <Check size={11.5} aria-hidden="true" />
                          </span>
                          <span>{point}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </SpotlightCard>

              {/* Structured Sections */}
              {article.sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <LtrNumber className="mt-1 px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.10] text-[11px] font-bold text-[var(--sky-soft)] shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </LtrNumber>
                    <h2
                      className={`font-display font-extrabold text-xl sm:text-2xl text-white ${
                        isRtl ? "leading-[1.35] tracking-normal" : "leading-tight"
                      }`}
                    >
                      {isRtl ? section.headingAr : section.headingEn}
                    </h2>
                  </div>

                  <div className="space-y-4 text-sm sm:text-base text-[var(--text-secondary)] leading-[1.85]">
                    {(isRtl ? section.paragraphsAr : section.paragraphsEn).map(
                      (paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      )
                    )}
                  </div>

                  {(isRtl ? section.calloutAr : section.calloutEn) && (
                    <div className="rounded-2xl border border-[#38BDF8]/30 bg-[linear-gradient(135deg,rgba(16,107,163,0.16)_0%,rgba(7,13,29,0.78)_100%)] p-4 sm:p-5 flex items-start gap-3">
                      <span className="mt-0.5 w-8 h-8 rounded-xl bg-[var(--brand-ocean)]/30 border border-[#38BDF8]/40 text-[#7DD3FC] flex items-center justify-center shrink-0">
                        <Sparkles size={14} aria-hidden="true" />
                      </span>
                      <p className="text-xs sm:text-sm text-[var(--text-primary)]/92 leading-[1.78]">
                        {isRtl ? section.calloutAr : section.calloutEn}
                      </p>
                    </div>
                  )}
                </section>
              ))}

              {/* Share & Contextual Trial Strip */}
              <div className="pt-7 border-t border-white/[0.09] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.12] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedUrl ? (
                      <>
                        <Check
                          size={14}
                          className="text-[var(--teal-soft)]"
                          aria-hidden="true"
                        />
                        <span className="text-[var(--teal-soft)]">
                          {isRtl ? "تم نسخ الرابط" : "Link Copied"}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        <span>{isRtl ? "نسخ رابط المقال" : "Copy Link"}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[42px] px-4 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.12] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors"
                  >
                    <Share2 size={14} aria-hidden="true" />
                    <span>{isRtl ? "مشاركة" : "Share"}</span>
                  </a>
                </div>

                <a
                  href={buildWhatsAppUrl(trialMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleTrialClick}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-xl btn-whatsapp-solid font-display font-bold text-xs sm:text-sm whitespace-nowrap"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>
                    {isRtl
                      ? "جرّب متحكم 14 يوم مجاناً"
                      : "Try Mot7km 14 Days Free"}
                  </span>
                </a>
              </div>
            </div>

            {/* Sticky Sidebar (4 cols) */}
            <aside className="lg:col-span-4 lg:sticky lg:top-[104px] space-y-5">
              {/* Interactive Table of Contents */}
              <SpotlightCard
                variant="default"
                radiusClass="rounded-[22px]"
                innerRadiusClass="rounded-[21px]"
                innerClassName="p-5"
              >
                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 text-xs font-display font-bold text-white mb-3.5">
                    <BookOpen
                      size={14}
                      className="text-[var(--mot7km-glow)]"
                      aria-hidden="true"
                    />
                    <span>{isRtl ? "فهرس المقال" : "On this page"}</span>
                  </div>

                  <nav
                    aria-label={
                      isRtl ? "أقسام المقال" : "Table of contents"
                    }
                    className="space-y-1.5"
                  >
                    {article.sections.map((section, idx) => {
                      const active = activeSectionId === section.id;
                      return (
                        <a
                          key={section.id}
                          href={`#${section.id}`}
                          onClick={() => setActiveSectionId(section.id)}
                          className={`relative flex items-start gap-2.5 py-2 ps-3 pe-2 rounded-xl text-xs leading-snug transition-colors ${
                            active
                              ? "bg-white/[0.06] text-white font-semibold"
                              : "text-[var(--text-muted)] hover:text-white hover:bg-white/[0.03]"
                          }`}
                        >
                          {active && (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-y-1.5 start-0 w-[2px] rounded-full bg-gradient-to-b from-[#38BDF8] to-[#14B8A6]"
                            />
                          )}
                          <LtrNumber className="text-[10.5px] font-bold text-[var(--sky-soft)] shrink-0 mt-0.5">
                            {String(idx + 1).padStart(2, "0")}
                          </LtrNumber>
                          <span>
                            {isRtl ? section.headingAr : section.headingEn}
                          </span>
                        </a>
                      );
                    })}
                  </nav>
                </div>
              </SpotlightCard>

              {/* Founding 30 Mini Offer Card */}
              <SpotlightCard
                variant="gold"
                radiusClass="rounded-[22px]"
                innerRadiusClass="rounded-[20.5px]"
                innerClassName="p-5"
                topGlowGradient="radial-gradient(ellipse 80% 45% at 50% -10%, rgba(212, 175, 55, 0.16) 0%, transparent 74%)"
              >
                <div className="relative z-10 space-y-3.5">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--founding-gold-deep)]/18 border border-[var(--founding-gold)]/40 text-[10.5px] font-bold text-[var(--founding-gold)]">
                    <Crown size={12} aria-hidden="true" />
                    <span
                      dir="ltr"
                      className="inline-block [unicode-bidi:isolate]"
                    >
                      FOUNDING 30
                    </span>
                  </div>

                  <div className="font-display font-extrabold text-base text-white leading-snug">
                    {isRtl ? (
                      <>
                        باقة{" "}
                        <span
                          dir="ltr"
                          className="inline-block [unicode-bidi:isolate]"
                        >
                          Pro Brand
                        </span>{" "}
                        بـ{" "}
                        <LtrNumber
                          variant="display"
                          className="text-[var(--founding-gold)]"
                        >
                          665
                        </LtrNumber>{" "}
                        ج.م/شهر
                      </>
                    ) : (
                      <>
                        Pro Brand at{" "}
                        <LtrNumber
                          variant="display"
                          className="text-[var(--founding-gold)]"
                        >
                          665
                        </LtrNumber>{" "}
                        EGP/mo
                      </>
                    )}
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {isRtl
                      ? "خصم 30% ثابت لأول 30 مطعم وكافيه مع تجهيز المنيو مجاناً وتجربة 14 يوم."
                      : "Locked 30% off for the first 30 venues with free onboarding & 14-day trial."}
                  </p>

                  <Link
                    href="/pricing"
                    className="w-full min-h-[42px] px-4 rounded-xl btn-vip-gold font-display font-bold text-xs inline-flex items-center justify-center gap-1.5"
                  >
                    <span>
                      {isRtl ? "استعرض الباقات" : "View Plans & Offer"}
                    </span>
                    <ArrowRight
                      size={13.5}
                      aria-hidden="true"
                      className="rtl:rotate-180 shrink-0"
                    />
                  </Link>
                </div>
              </SpotlightCard>
            </aside>
          </div>

          {/* Related Guides */}
          {related.length > 0 && (
            <section className="mt-16 sm:mt-20 pt-12 border-t border-white/[0.08]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                <h2
                  className={`font-display font-extrabold text-xl sm:text-2xl heading-metallic ${
                    isRtl ? "tracking-normal" : "tracking-[-0.02em]"
                  }`}
                >
                  {isRtl ? "مقالات ذات صلة" : "Related Guides"}
                </h2>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[var(--sky-soft)] hover:text-white transition-colors"
                >
                  <span>{isRtl ? "كل الأدلة" : "All guides"}</span>
                  <ArrowRight
                    size={13.5}
                    aria-hidden="true"
                    className="rtl:rotate-180 shrink-0"
                  />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/blog/${rel.slug}`}
                    className="group flex h-full rounded-[20px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
                  >
                    <SpotlightCard
                      variant="default"
                      radiusClass="rounded-[20px]"
                      innerRadiusClass="rounded-[19px]"
                      className="w-full flex transition-transform duration-250 group-hover:-translate-y-1"
                      innerClassName="flex flex-col"
                    >
                      <div className="relative aspect-[1200/630] w-full overflow-hidden border-b border-white/[0.08] bg-[#040813]">
                        <Image
                          src={rel.image}
                          alt={isRtl ? rel.titleAr : rel.titleEn}
                          width={1200}
                          height={630}
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="p-4 sm:p-5 flex flex-col flex-1 relative z-10">
                        <span className="text-[11px] font-semibold text-[#7DD3FC] mb-2">
                          {getCategoryLabel(rel.category, isRtl)}
                        </span>
                        <h3 className="font-display font-bold text-sm sm:text-base text-white leading-snug group-hover:text-[var(--sky-soft)] transition-colors flex-1">
                          {isRtl ? rel.titleAr : rel.titleEn}
                        </h3>
                      </div>
                    </SpotlightCard>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </article>

      <FinalCTA />
      <Footer />
    </main>
  );
}
