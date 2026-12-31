"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  BookOpen,
  Search,
  Clock,
  ArrowRight,
  X,
  Check,
  Sparkles,
  Calendar,
} from "lucide-react";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  getCategoryLabel,
} from "@/data/blogArticles";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function BlogIndexClient() {
  const { i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("all");

  const featuredArticle = useMemo(
    () => BLOG_ARTICLES.find((a) => a.featured) ?? BLOG_ARTICLES[0],
    []
  );

  const showFeatured = category === "all" && !query.trim();

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: BLOG_ARTICLES.length };
    for (const art of BLOG_ARTICLES) {
      counts[art.category] = (counts[art.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_ARTICLES.filter((art) => {
      if (showFeatured && art.slug === featuredArticle.slug) return false;
      const catOk = category === "all" || art.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        art.titleAr.toLowerCase().includes(q) ||
        art.titleEn.toLowerCase().includes(q) ||
        art.excerptAr.toLowerCase().includes(q) ||
        art.excerptEn.toLowerCase().includes(q) ||
        art.keywordsAr.some((kw) => kw.toLowerCase().includes(q)) ||
        art.keywordsEn.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [query, category, showFeatured, featuredArticle.slug]);

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] bg-transparent text-text-primary flex flex-col"
    >
      <section className="relative pt-14 sm:pt-20 pb-20 sm:pb-24 overflow-x-clip">
        {/* Soft Ambient Ocean Studio Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[92%] max-w-[1040px] h-[420px] -z-10"
          style={{
            background:
              "radial-gradient(ellipse 60% 52% at 50% 18%, rgba(24, 138, 194, 0.20) 0%, rgba(20, 184, 166, 0.08) 48%, transparent 76%)",
          }}
        />

        <ResponsiveContainer size="default">
          {/* Editorial Blog Header */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-4">
              <BookOpen
                size={13}
                className="text-[var(--mot7km-glow)] shrink-0"
                aria-hidden="true"
              />
              <span className="eyebrow-latin text-[11px] font-semibold text-[var(--text-secondary)]">
                {isRtl ? "مدونة متحكم" : "MOT7KM JOURNAL"}
              </span>
              <span aria-hidden="true" className="w-px h-3 bg-white/[0.14]" />
              <LtrNumber className="text-[11px] font-bold text-[var(--sky-soft)]">
                {BLOG_ARTICLES.length}
              </LtrNumber>
            </div>

            <h1
              className={`font-display font-extrabold text-[clamp(1.85rem,3.4vw,2.9rem)] heading-metallic mb-4 ${
                isRtl
                  ? "leading-[1.24] tracking-normal"
                  : "leading-[1.1] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  أدلة عملية لنمو{" "}
                  <span className="text-accent-sky">مطعمك وكافيهك</span>
                </>
              ) : (
                <>
                  Practical guides to grow{" "}
                  <span className="text-accent-sky">your venue</span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[54ch] mx-auto">
              {isRtl
                ? "استراتيجيات واضحة للتحول لمنيو QR، تقليل مصاريف الطباعة، وزيادة طلباتك المباشرة بـ 0% عمولة في مصر."
                : "Actionable playbooks for QR menus, cutting print waste, and growing direct 0% commission orders."}
            </p>
          </motion.div>

          {/* Featured Spotlight Guide (Shown on Default Unfiltered View) */}
          {showFeatured && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="mb-10 sm:mb-12"
            >
              <SpotlightCard
                variant="sky"
                radiusClass="rounded-[28px]"
                innerRadiusClass="rounded-[26.5px]"
                topGlowGradient="radial-gradient(ellipse 68% 50% at 50% -10%, rgba(24, 138, 194, 0.24) 0%, transparent 76%)"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch relative z-10">
                  <Link
                    href={`/blog/${featuredArticle.slug}`}
                    className="lg:col-span-7 relative aspect-[1200/630] lg:aspect-auto lg:min-h-[340px] w-full overflow-hidden bg-[#040813] border-b lg:border-b-0 lg:border-e border-white/[0.08] block group"
                  >
                    <Image
                      src={featuredArticle.image}
                      alt={
                        isRtl
                          ? featuredArticle.titleAr
                          : featuredArticle.titleEn
                      }
                      fill
                      loading="eager"
                      fetchPriority="high"
                      sizes="(max-width: 1023px) 100vw, 58vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050914]/55 via-transparent to-transparent"
                    />
                  </Link>

                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--brand-ocean)]/30 border border-[#38BDF8]/40 text-[11px] font-bold text-[#7DD3FC]">
                          <Sparkles size={11.5} aria-hidden="true" />
                          <span>{isRtl ? "دليل مميز" : "Featured Guide"}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                          <Clock size={12.5} aria-hidden="true" />
                          <LtrNumber variant="display">
                            {featuredArticle.readMin}
                          </LtrNumber>{" "}
                          {isRtl ? "د قراءة" : "min read"}
                        </span>
                      </div>

                      <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white leading-snug mb-3">
                        <Link
                          href={`/blog/${featuredArticle.slug}`}
                          className="hover:text-[var(--sky-soft)] transition-colors"
                        >
                          {isRtl
                            ? featuredArticle.titleAr
                            : featuredArticle.titleEn}
                        </Link>
                      </h2>

                      <p className="text-sm text-[var(--text-secondary)] leading-[1.72] mb-4">
                        {isRtl
                          ? featuredArticle.excerptAr
                          : featuredArticle.excerptEn}
                      </p>

                      <ul className="space-y-2 mb-5">
                        {(isRtl
                          ? featuredArticle.takeawaysAr
                          : featuredArticle.takeawaysEn
                        )
                          .slice(0, 2)
                          .map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-xs text-[var(--text-secondary)] leading-relaxed"
                            >
                              <Check
                                size={14}
                                aria-hidden="true"
                                className="text-[var(--teal-soft)] mt-0.5 shrink-0"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                        <Calendar size={12.5} aria-hidden="true" />
                        <LtrNumber>{featuredArticle.publishedAt}</LtrNumber>
                      </span>

                      <Link
                        href={`/blog/${featuredArticle.slug}`}
                        className="inline-flex items-center gap-2 min-h-[42px] px-5 rounded-xl btn-primary btn-shimmer font-display font-bold text-xs sm:text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
                      >
                        <span>{isRtl ? "اقرأ الدليل" : "Read Guide"}</span>
                        <ArrowRight
                          size={14}
                          aria-hidden="true"
                          className="rtl:rotate-180 shrink-0"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          )}

          {/* Machined Glass Category Filter Pill Bar + Search */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-9 sm:mb-10">
            <div
              className="rounded-full p-[1px] max-w-full overflow-hidden self-start lg:self-auto"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 100%)",
              }}
            >
              <div
                role="tablist"
                aria-label={isRtl ? "تصنيفات المقالات" : "Article categories"}
                className="flex items-center gap-1 p-1.5 rounded-full bg-[#060B18]/92 backdrop-blur-xl overflow-x-auto hide-scrollbar"
              >
                {BLOG_CATEGORIES.map((cat) => {
                  const active = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(cat.id)}
                      className={`relative inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)] ${
                        active
                          ? "text-white"
                          : "text-[var(--text-muted)] hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="blog-category-pill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute inset-0 rounded-full ring-1 ring-inset ring-[#38BDF8]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
                          style={{
                            background:
                              "linear-gradient(135deg, rgba(16,107,163,0.48) 0%, rgba(24,138,194,0.28) 100%)",
                          }}
                        />
                      )}
                      <span className="relative z-10">
                        {isRtl ? cat.ar : cat.en}
                      </span>
                      <LtrNumber
                        className={`relative z-10 text-[10.5px] px-1.5 py-0.5 rounded-full ${
                          active
                            ? "bg-white/[0.15] text-white"
                            : "bg-white/[0.05] text-[var(--text-subtle)]"
                        }`}
                      >
                        {categoryCounts[cat.id] ?? 0}
                      </LtrNumber>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search
                size={15}
                className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 text-[var(--text-subtle)]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isRtl ? "ابحث في المقالات..." : "Search articles..."
                }
                aria-label={isRtl ? "ابحث في المقالات" : "Search articles"}
                className="w-full min-h-[44px] ps-10 pe-10 rounded-full bg-[#0A1124]/88 border border-white/[0.12] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={isRtl ? "مسح البحث" : "Clear search"}
                  className="absolute top-1/2 -translate-y-1/2 end-2.5 w-7 h-7 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-[var(--text-muted)] hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X size={13} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* 3-Column SEO Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, idx) => (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(idx * 0.04, 0.24),
                  ease: EASE_OUT_EXPO,
                }}
              >
                <Link
                  href={`/blog/${article.slug}`}
                  className="group flex h-full rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--mot7km-glow)]"
                >
                  <SpotlightCard
                    variant="default"
                    radiusClass="rounded-[22px]"
                    innerRadiusClass="rounded-[21px]"
                    className="w-full flex transition-transform duration-250 group-hover:-translate-y-1"
                    innerClassName="flex flex-col"
                  >
                    <div className="relative aspect-[1200/630] w-full overflow-hidden border-b border-white/[0.08] bg-[#040813]">
                      <Image
                        src={article.image}
                        alt={isRtl ? article.titleAr : article.titleEn}
                        width={1200}
                        height={630}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="p-5 sm:p-6 flex flex-col flex-1 relative z-10">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--text-muted)] mb-3">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#38BDF8]/12 border border-[#38BDF8]/25 font-semibold text-[#7DD3FC]">
                          {getCategoryLabel(article.category, isRtl)}
                        </span>
                        <span className="inline-flex items-center gap-1 shrink-0">
                          <Clock size={12} aria-hidden="true" />
                          <LtrNumber variant="display">
                            {article.readMin}
                          </LtrNumber>{" "}
                          {isRtl ? "د قراءة" : "min read"}
                        </span>
                      </div>

                      <h2 className="font-display font-bold text-base sm:text-lg text-white leading-snug mb-2.5 group-hover:text-[var(--sky-soft)] transition-colors">
                        {isRtl ? article.titleAr : article.titleEn}
                      </h2>

                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-5 flex-1">
                        {isRtl ? article.excerptAr : article.excerptEn}
                      </p>

                      <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
                        <span className="text-[11px] text-[var(--text-subtle)]">
                          <LtrNumber>{article.publishedAt}</LtrNumber>
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-display font-bold text-[var(--sky-soft)] group-hover:text-white transition-colors">
                          <span>
                            {isRtl ? "اقرأ الدليل" : "Read guide"}
                          </span>
                          <ArrowRight
                            size={13.5}
                            aria-hidden="true"
                            className="rtl:rotate-180 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                          />
                        </span>
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </motion.div>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-16 space-y-4">
              <p className="text-sm text-[var(--text-muted)]">
                {isRtl
                  ? "لا توجد مقالات مطابقة لبحثك حالياً."
                  : "No articles match your search."}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
                className="inline-flex items-center justify-center min-h-[42px] px-5 rounded-full btn-secondary text-xs font-semibold cursor-pointer"
              >
                {isRtl ? "عرض كل المقالات" : "Show all guides"}
              </button>
            </div>
          )}
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      <FinalCTA />
      <Footer />
    </main>
  );
}
