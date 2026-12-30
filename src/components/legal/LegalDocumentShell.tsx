"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ensureFullTranslations } from "@/lib/i18nBundles";

ensureFullTranslations();
import {
  ShieldCheck,
  FileText,
  Scale,
  Trash2,
  Search,
  X,
  Link2,
  Check,
  Printer,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import Footer from "@/components/layout/Footer";
import SpotlightCard from "@/components/ui/SpotlightCard";
import ScrollHorizonDivider from "@/components/ui/ScrollHorizonDivider";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export type LegalPath = "/privacy" | "/terms" | "/usage" | "/delete-account";

const HUB_ITEMS = [
  {
    href: "/privacy" as const,
    icon: ShieldCheck,
    ar: "سياسة الخصوصية",
    en: "Privacy Policy",
    tone: "sky" as const,
  },
  {
    href: "/terms" as const,
    icon: FileText,
    ar: "الشروط والأحكام",
    en: "Terms of Service",
    tone: "sky" as const,
  },
  {
    href: "/usage" as const,
    icon: Scale,
    ar: "سياسة الاستخدام",
    en: "Acceptable Use",
    tone: "sky" as const,
  },
  {
    href: "/delete-account" as const,
    icon: Trash2,
    ar: "حذف الحساب",
    en: "Delete Account",
    tone: "rose" as const,
  },
] as const;

export function LegalHubTabs({
  activePath,
  isRtl,
}: {
  activePath: LegalPath;
  isRtl: boolean;
}) {
  return (
    <div className="flex justify-center mb-8 print:hidden">
      <div
        className="inline-block max-w-full rounded-full p-[1px] shadow-[0_14px_38px_rgba(2,6,23,0.62)] overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 100%)",
        }}
      >
        <nav
          aria-label={isRtl ? "مركز السياسات والقانوني" : "Legal & Trust Center"}
          className="flex items-center gap-1 p-1.5 rounded-full bg-[#060B18]/92 backdrop-blur-xl overflow-x-auto hide-scrollbar"
        >
          {HUB_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activePath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? item.tone === "rose"
                      ? "text-[var(--rose-soft)] bg-[var(--rose-pain)]/16 ring-1 ring-inset ring-[var(--rose-pain)]/50"
                      : "text-white bg-[var(--brand-ocean)]/36 ring-1 ring-inset ring-[#38BDF8]/45"
                    : "text-[var(--text-muted)] hover:text-white hover:bg-white/[0.04]"
                }`}
              >
                <Icon size={13.5} aria-hidden="true" className="shrink-0" />
                <span>{isRtl ? item.ar : item.en}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export interface LegalHighlight {
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

export interface LegalFooterLink {
  href: string;
  labelAr: string;
  labelEn: string;
  tone?: "default" | "rose";
}

interface LegalDocumentShellProps {
  namespace: "privacy" | "terms" | "usage";
  maxSections: number;
  activePath: "/privacy" | "/terms" | "/usage";
  eyebrowAr: string;
  eyebrowEn: string;
  highlights: readonly LegalHighlight[];
  footerLinks: readonly LegalFooterLink[];
}

export default function LegalDocumentShell({
  namespace,
  maxSections,
  activePath,
  eyebrowAr,
  eyebrowEn,
  highlights,
  footerLinks,
}: LegalDocumentShellProps) {
  const { t, i18n } = useTranslation();
  const isRtl = !i18n.language?.startsWith("en");

  const [query, setQuery] = useState("");
  const [activeClauseId, setActiveClauseId] = useState("clause-01");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const HeaderIcon =
    namespace === "privacy"
      ? ShieldCheck
      : namespace === "terms"
      ? FileText
      : Scale;

  const allSections = useMemo(
    () =>
      Array.from({ length: maxSections }, (_, i) => {
        const num = String(i + 1).padStart(2, "0");
        return {
          id: `clause-${num}`,
          num,
          title: t(`${namespace}.sections.s${i + 1}.title`),
          content: t(`${namespace}.sections.s${i + 1}.content`),
        };
      }).filter((s) => s.title && !s.title.startsWith(`${namespace}.sections.`)),
    [t, namespace, maxSections]
  );

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allSections;
    return allSections.filter(
      (sec) =>
        sec.title.toLowerCase().includes(q) ||
        sec.content.toLowerCase().includes(q)
    );
  }, [allSections, query]);

  useEffect(() => {
    const elements = filteredSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveClauseId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.04 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [filteredSections]);

  const handleCopyClauseLink = useCallback(
    async (clauseId: string) => {
      try {
        const url = `${window.location.origin}${activePath}#${clauseId}`;
        await navigator.clipboard.writeText(url);
        setCopiedId(clauseId);
        window.setTimeout(
          () => setCopiedId((prev) => (prev === clauseId ? null : prev)),
          2000
        );
      } catch {
        // Ignore clipboard failures
      }
    },
    [activePath]
  );

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-[100dvh] flex flex-col bg-transparent text-white"
    >
      <section className="relative flex-1 pt-12 sm:pt-16 pb-20 sm:pb-24 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[92%] max-w-[1040px] h-[420px] -z-10 print:hidden"
          style={{
            background:
              "radial-gradient(ellipse 60% 52% at 50% 18%, rgba(24, 138, 194, 0.18) 0%, rgba(20, 184, 166, 0.06) 50%, transparent 76%)",
          }}
        />

        <ResponsiveContainer size="default">
          <LegalHubTabs activePath={activePath} isRtl={isRtl} />

          {/* Editorial Hero Header */}
          <motion.header
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.035] border border-white/[0.10] shadow-[inset_0_1px_0_rgba(255,255,255,0.10)] backdrop-blur-md mb-4">
              <HeaderIcon
                size={13.5}
                className="text-[var(--mot7km-glow)] shrink-0"
                aria-hidden="true"
              />
              <span
                className={`text-[11px] font-semibold text-[var(--sky-soft)] ${
                  isRtl
                    ? "tracking-normal"
                    : "font-latin tracking-[0.12em] uppercase"
                }`}
              >
                {isRtl ? eyebrowAr : eyebrowEn}
              </span>
            </div>

            <h1
              className={`font-display font-extrabold text-[clamp(1.85rem,3.6vw,3rem)] heading-metallic mb-4 ${
                isRtl
                  ? "leading-[1.24] tracking-normal"
                  : "leading-[1.12] tracking-[-0.025em]"
              }`}
            >
              {t(`${namespace}.title`)}
            </h1>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-[60ch] mx-auto leading-[1.72] mb-6">
              {t(`${namespace}.desc`)}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.10] text-xs font-medium text-[var(--text-muted)]">
                <span>{t(`${namespace}.lastUpdated`)}</span>
                <span aria-hidden="true" className="opacity-30">
                  •
                </span>
                <span className="text-[var(--sky-soft)] font-semibold">
                  <LtrNumber>{allSections.length}</LtrNumber>{" "}
                  {isRtl ? "بند" : "clauses"}
                </span>
              </span>

              <button
                type="button"
                onClick={handlePrint}
                className="print:hidden inline-flex items-center gap-1.5 min-h-[34px] px-3.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.10] text-xs font-semibold text-[var(--text-secondary)] hover:text-white transition-colors cursor-pointer"
              >
                <Printer size={13} aria-hidden="true" />
                <span>{isRtl ? "طباعة / PDF" : "Print / PDF"}</span>
              </button>
            </div>
          </motion.header>

          {/* Plain-Language Executive Summary (3 Cards) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {highlights.map((item) => (
              <SpotlightCard
                key={item.titleEn}
                variant="sky"
                radiusClass="rounded-[20px]"
                innerRadiusClass="rounded-[18.5px]"
                innerClassName="p-5 flex items-start gap-3"
              >
                <span className="relative z-10 w-8 h-8 rounded-xl bg-[var(--growth-teal)]/16 border border-[var(--teal-soft)]/38 text-[var(--teal-soft)] flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 size={15} aria-hidden="true" />
                </span>
                <div className="relative z-10 min-w-0">
                  <h2 className="font-display font-bold text-sm text-white mb-1">
                    {isRtl ? item.titleAr : item.titleEn}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {isRtl ? item.descAr : item.descEn}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>

          {/* 12-Col Reading Layout: Sticky Search + TOC (4) | Clauses (8) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-10 items-start">
            {/* Sticky Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-[104px] space-y-4 print:hidden">
              {/* Instant Clause Search */}
              <div className="relative">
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
                    isRtl ? "ابحث داخل البنود..." : "Search clauses..."
                  }
                  aria-label={isRtl ? "ابحث داخل البنود" : "Search clauses"}
                  className="w-full min-h-[44px] ps-10 pe-10 rounded-xl bg-[#0A1124]/88 border border-white/[0.12] text-base sm:text-sm text-white placeholder:text-[var(--text-subtle)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label={isRtl ? "مسح البحث" : "Clear search"}
                    className="absolute top-1/2 -translate-y-1/2 end-2.5 w-7 h-7 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-[var(--text-muted)] hover:text-white flex items-center justify-center cursor-pointer"
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Scroll-Synced Table of Contents */}
              <SpotlightCard
                variant="default"
                radiusClass="rounded-[22px]"
                innerRadiusClass="rounded-[21px]"
                innerClassName="p-4 sm:p-5"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-2 text-xs font-display font-bold text-white">
                      <BookOpen
                        size={14}
                        className="text-[var(--mot7km-glow)]"
                        aria-hidden="true"
                      />
                      <span>{isRtl ? "فهرس الوثيقة" : "On this page"}</span>
                    </span>
                    <LtrNumber className="text-[11px] font-semibold text-[var(--text-subtle)]">
                      {`${filteredSections.length} / ${allSections.length}`}
                    </LtrNumber>
                  </div>

                  <nav
                    aria-label={isRtl ? "فهرس البنود" : "Table of contents"}
                    className="space-y-1 max-h-[52dvh] overflow-y-auto pe-1"
                  >
                    {filteredSections.map((section) => {
                      const active = activeClauseId === section.id;
                      return (
                        <a
                          key={section.id}
                          href={`#${section.id}`}
                          onClick={() => setActiveClauseId(section.id)}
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
                            {section.num}
                          </LtrNumber>
                          <span className="truncate">{section.title}</span>
                        </a>
                      );
                    })}
                  </nav>
                </div>
              </SpotlightCard>
            </aside>

            {/* Clauses Content Column */}
            <div className="lg:col-span-8 min-w-0">
              <SpotlightCard
                variant="default"
                radiusClass="rounded-[26px]"
                innerRadiusClass="rounded-[24.5px]"
                innerClassName="p-6 sm:p-9 md:p-10"
              >
                {filteredSections.length > 0 ? (
                  <div className="relative z-10 space-y-8">
                    {filteredSections.map((section, idx) => {
                      const isCopied = copiedId === section.id;
                      return (
                        <section
                          key={section.id}
                          id={section.id}
                          className="scroll-mt-28 group"
                        >
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <h2 className="font-display font-bold text-base sm:text-lg text-white flex items-baseline gap-2.5 leading-snug">
                              <LtrNumber className="px-2 py-0.5 rounded-full bg-white/[0.045] border border-white/[0.10] text-[11px] font-bold text-[var(--sky-soft)] shrink-0">
                                {section.num}
                              </LtrNumber>
                              <span>{section.title}</span>
                            </h2>

                            <button
                              type="button"
                              onClick={() => handleCopyClauseLink(section.id)}
                              aria-label={
                                isRtl
                                  ? `نسخ رابط البند ${section.num}`
                                  : `Copy link to section ${section.num}`
                              }
                              className="print:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/[0.03] hover:bg-white/[0.09] border border-white/[0.08] text-[var(--text-subtle)] hover:text-white transition-colors shrink-0 cursor-pointer"
                            >
                              {isCopied ? (
                                <Check
                                  size={13.5}
                                  className="text-[var(--teal-soft)]"
                                  aria-hidden="true"
                                />
                              ) : (
                                <Link2 size={13.5} aria-hidden="true" />
                              )}
                            </button>
                          </div>

                          <div className="ps-4 border-s-2 border-[var(--mot7km-glow)]/22 group-hover:border-[var(--mot7km-glow)]/60 transition-colors duration-300">
                            <p className="text-[var(--text-secondary)] leading-[1.85] text-sm sm:text-[0.95rem] whitespace-pre-wrap">
                              {section.content}
                            </p>
                          </div>

                          {idx < filteredSections.length - 1 && (
                            <div className="mt-8 h-px bg-white/[0.07] w-full" />
                          )}
                        </section>
                      );
                    })}
                  </div>
                ) : (
                  <div className="relative z-10 text-center py-14 space-y-4">
                    <p className="text-sm text-[var(--text-muted)]">
                      {isRtl
                        ? "لم يتم العثور على بنود مطابقة لبحثك."
                        : "No clauses match your search query."}
                    </p>
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="inline-flex items-center justify-center min-h-[40px] px-5 rounded-full btn-secondary text-xs font-semibold cursor-pointer"
                    >
                      {isRtl ? "عرض كل البنود" : "Reset search"}
                    </button>
                  </div>
                )}
              </SpotlightCard>

              {/* Related Legal Links */}
              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 print:hidden">
                {footerLinks.map((lnk) => (
                  <Link
                    key={lnk.href}
                    href={lnk.href}
                    className={`inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl border text-xs font-semibold transition-colors ${
                      lnk.tone === "rose"
                        ? "bg-[var(--rose-pain)]/12 hover:bg-[var(--rose-pain)]/20 border-[var(--rose-pain)]/35 text-[var(--rose-soft)]"
                        : "bg-white/[0.04] hover:bg-white/[0.09] border-white/[0.10] text-[var(--text-secondary)] hover:text-white"
                    }`}
                  >
                    <span>{isRtl ? lnk.labelAr : lnk.labelEn}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </ResponsiveContainer>

        <ScrollHorizonDivider />
      </section>

      <Footer />
    </main>
  );
}
