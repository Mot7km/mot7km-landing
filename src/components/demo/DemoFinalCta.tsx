"use client";

import { useCallback, type MouseEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Crown,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { ResponsiveContainer } from "@/components/responsive/ResponsiveContainer";
import LtrNumber from "@/components/ui/LtrNumber";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";

export default function DemoFinalCta({ isRtl }: { isRtl: boolean }) {
  const launchMsg = isRtl
    ? "أهلاً متحكم، جرّبت المنيو في صفحة النماذج وعايز أجهّز منيو مطعمي بالذكاء الاصطناعي وأبدأ الـ 14 يوم المجانية"
    : "Hello Mot7km, I tried the live menu demo and want to set up my restaurant menu with AI for the 14-day free trial";

  const handleLaunchClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      const refCode = getActiveRefCode();
      if (refCode) {
        event.currentTarget.href = buildWhatsAppUrl(launchMsg, refCode);
      }
    },
    [launchMsg]
  );

  return (
    <section className="relative py-16 sm:py-24 overflow-x-clip">
      <ResponsiveContainer size="default">
        <SpotlightCard
          variant="sky"
          radiusClass="rounded-[30px]"
          innerRadiusClass="rounded-[28.5px]"
          topGlowGradient="radial-gradient(ellipse 70% 50% at 50% -10%, rgba(24, 138, 194, 0.28) 0%, rgba(212, 175, 55, 0.08) 55%, transparent 78%)"
          innerClassName="px-6 py-10 sm:px-10 sm:py-14 text-center"
        >
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            {/* Founding 30 Champagne Gold Micro-Pass */}
            <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--founding-gold)]/12 border border-[var(--founding-gold)]/40 text-xs font-bold text-[var(--founding-gold)]">
              <Crown size={13.5} className="shrink-0" aria-hidden="true" />
              <span>
                {isRtl ? (
                  <>
                    عرض Founding 30 — باقة Pro Brand بـ{" "}
                    <LtrNumber variant="display">
                      {BRAND.foundingProMonthlyEgp}
                    </LtrNumber>{" "}
                    ج.م/شهر + تجهيز مجاني
                  </>
                ) : (
                  <>
                    Founding 30 — Pro Brand at{" "}
                    <LtrNumber variant="display">
                      {BRAND.foundingProMonthlyEgp}
                    </LtrNumber>{" "}
                    EGP/mo + free AI setup
                  </>
                )}
              </span>
            </div>

            <h2
              className={`font-display font-extrabold text-[clamp(1.65rem,3.2vw,2.6rem)] heading-metallic text-balance ${
                isRtl
                  ? "leading-[1.24] tracking-normal"
                  : "leading-[1.12] tracking-[-0.025em]"
              }`}
            >
              {isRtl ? (
                <>
                  عجبك شكل منيو مطعمك؟ خلّينا{" "}
                  <span className="text-accent-sky">نجهّزه بالكامل</span> في 3
                  دقايق
                </>
              ) : (
                <>
                  Loved your live preview? Let us{" "}
                  <span className="text-accent-sky">launch your full menu</span>{" "}
                  in 3 minutes
                </>
              )}
            </h2>

            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-[1.7] max-w-[50ch] mx-auto">
              {isRtl
                ? "ابعت صورة منيوك الورقي على واتساب، وفريقنا مع الذكاء الاصطناعي هيرفع الأصناف والأسعار بألوان اللوجو ويبعتلك رابط المعاينة الحقيقي."
                : "Send a photo of your paper menu on WhatsApp — we import your items with AI, match your brand colors, and hand you a ready QR menu."}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(launchMsg)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLaunchClick}
                className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 rounded-xl btn-whatsapp-solid font-display font-bold text-sm"
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>
                  {isRtl
                    ? "ابعت منيوك على واتساب وابدأ مجاناً"
                    : "Send Your Menu on WhatsApp — Free"}
                </span>
                <ArrowRight
                  size={15}
                  className="rtl:rotate-180 shrink-0"
                  aria-hidden="true"
                />
              </a>

              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 rounded-xl btn-secondary font-display font-semibold text-sm"
              >
                <span>
                  {isRtl ? "قارن الباقات والأسعار" : "Compare Plans & Pricing"}
                </span>
              </Link>
            </div>

            {/* Quiet Proof Strip */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-3 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles
                  size={13}
                  className="text-[var(--sky-soft)]"
                  aria-hidden="true"
                />
                <span>{isRtl ? "تجهيز مجاني بالـ AI" : "Free AI setup"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  size={13}
                  className="text-[var(--teal-soft)]"
                  aria-hidden="true"
                />
                <span>
                  {isRtl
                    ? `تفعيل InstaPay خلال ${BRAND.activationWindowAr}`
                    : `InstaPay activation in ${BRAND.activationWindowEn}`}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  size={13}
                  className="text-[var(--founding-gold)]"
                  aria-hidden="true"
                />
                <span>
                  {isRtl ? "14 يوم بدون بطاقة" : "14 days, no credit card"}
                </span>
              </span>
            </div>
          </div>
        </SpotlightCard>
      </ResponsiveContainer>
    </section>
  );
}
