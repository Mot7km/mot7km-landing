"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Crown,
  ExternalLink,
  Hand,
  ImagePlus,
  Languages,
  Layers,
  Loader2,
  Lock,
  MessageCircle,
  Moon,
  Palette,
  Plus,
  RefreshCw,
  RotateCcw,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Store,
  Sun,
  Trash2,
  UtensilsCrossed,
  WifiOff,
} from "lucide-react";
import LtrNumber from "@/components/ui/LtrNumber";
import { BRAND, buildWhatsAppUrl } from "@/lib/constants";
import { getActiveRefCode } from "@/lib/attribution";
import { TemplateWireframeThumb } from "./TemplateThumbnails";

export type StudioVenueType =
  | "cafe"
  | "restaurant"
  | "qsr"
  | "bakery"
  | "juice";

export type StudioTemplateId =
  | "free_text"
  | "free_list"
  | "free_grid"
  | "classic"
  | "qsr"
  | "compact"
  | "dining"
  | "cafe"
  | "juice"
  | "bakery";

export type StudioPlanTier = "free" | "starter" | "pro_brand";
export type StudioTierFilter = "all" | StudioPlanTier;
export type StudioControlTab = "templates" | "brand" | "items";
export type PreviewConnectionStatus = "loading" | "connected" | "blocked";

export interface ExternalStudioPreset {
  venueType: StudioVenueType;
  templateId: StudioTemplateId;
  nonce: number;
}

export interface StudioCustomItem {
  id: string;
  nameAr: string;
  nameEn: string;
  price: number;
}

export interface StudioTemplateMeta {
  id: StudioTemplateId;
  tier: StudioPlanTier;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
}

export interface StudioColorPreset {
  id: string;
  nameAr: string;
  nameEn: string;
  primary: string;
  secondary: string;
  accent: string;
}

export interface StudioVenuePreset {
  id: StudioVenueType;
  nameAr: string;
  nameEn: string;
  sampleAr: string;
  sampleEn: string;
  sloganAr: string;
  sloganEn: string;
  defaultTemplate: StudioTemplateId;
  colorPresetId: string;
  items: StudioCustomItem[];
}

export const PREVIEW_ORIGIN = (
  process.env.NEXT_PUBLIC_MENU_PREVIEW_URL || BRAND.menuDomain
).replace(/\/+$/, "");

export const ALL_TEMPLATES: readonly StudioTemplateMeta[] = [
  // Pro Brand (4) — featured first for highest visual impact
  {
    id: "cafe",
    tier: "pro_brand",
    nameAr: "كافيه ومختص",
    nameEn: "Specialty Cafe",
    descAr: "فلتر ساخن/بارد + أحجام S/M/L",
    descEn: "Hot/Iced tabs & S/M/L variants",
  },
  {
    id: "dining",
    tier: "pro_brand",
    nameAr: "مطاعم فاخرة",
    nameEn: "Fine Dining",
    descAr: "تنسيق راقٍ + اختيارات الشيف",
    descEn: "Editorial layout & chef picks",
  },
  {
    id: "bakery",
    tier: "pro_brand",
    nameAr: "مخبز وحلويات",
    nameEn: "Bakery & Pastry",
    descAr: "بطاقة تورتة رئيسية + وقت التجهيز",
    descEn: "Hero cake card & pre-order time",
  },
  {
    id: "juice",
    tier: "pro_brand",
    nameAr: "عصائر وهيلثي",
    nameEn: "Juice & Healthy",
    descAr: "سعرات حرارية + وسوم صحية",
    descEn: "Calories & vibrant fresh cards",
  },
  // Starter (3)
  {
    id: "classic",
    tier: "starter",
    nameAr: "كلاسيك متكامل",
    nameEn: "Classic Full",
    descAr: "سلايدر عروض + بحث + سلة واتساب",
    descEn: "Promo slider, search & cart",
  },
  {
    id: "qsr",
    tier: "starter",
    nameAr: "برجر وسريع (QSR)",
    nameEn: "Burger & QSR",
    descAr: "خصومات بارزة + كومبو سريع",
    descEn: "Discounts & combo upsells",
  },
  {
    id: "compact",
    tier: "starter",
    nameAr: "مضغوط لقوائم كبيرة",
    nameEn: "Compact Dense",
    descAr: "تصفح سريع لقوائم الأصناف الكبيرة",
    descEn: "Fast scan for large catalogs",
  },
  // Free (3)
  {
    id: "free_text",
    tier: "free",
    nameAr: "نصي سريع",
    nameEn: "Clean Text",
    descAr: "قائمة نصية خفيفة بدون صور",
    descEn: "Fast text-first menu layout",
  },
  {
    id: "free_list",
    tier: "free",
    nameAr: "قائمة بالصور",
    nameEn: "Photo List",
    descAr: "صفوف أفقية بصورة وسعر واضح",
    descEn: "Clean horizontal photo rows",
  },
  {
    id: "free_grid",
    tier: "free",
    nameAr: "شبكة بالصور",
    nameEn: "Photo Grid",
    descAr: "بطاقات شبكية ثنائية للموبايل",
    descEn: "2-column mobile photo cards",
  },
] as const;

export const COLOR_PRESETS: readonly StudioColorPreset[] = [
  {
    id: "espresso",
    nameAr: "إسبريسو ذهبي",
    nameEn: "Espresso Gold",
    primary: "#C68B59",
    secondary: "#2C1D14",
    accent: "#E6B17E",
  },
  {
    id: "sky",
    nameAr: "أزرق متحكم",
    nameEn: "Mot7km Sky",
    primary: "#188AC2",
    secondary: "#0B2948",
    accent: "#38BDF8",
  },
  {
    id: "teal",
    nameAr: "زمردي فاخر",
    nameEn: "Emerald Dining",
    primary: "#14B8A6",
    secondary: "#0F172A",
    accent: "#D4AF37",
  },
  {
    id: "crimson",
    nameAr: "قرمزي برجر",
    nameEn: "Smash Crimson",
    primary: "#E11D48",
    secondary: "#18181B",
    accent: "#F59E0B",
  },
  {
    id: "amber",
    nameAr: "كهرماني مخبز",
    nameEn: "Warm Bakery",
    primary: "#D97706",
    secondary: "#291D16",
    accent: "#F59E0B",
  },
  {
    id: "green",
    nameAr: "أخضر فريش",
    nameEn: "Fresh Botanical",
    primary: "#10B981",
    secondary: "#064E3B",
    accent: "#F59E0B",
  },
] as const;

export const VENUE_PRESETS: readonly StudioVenuePreset[] = [
  {
    id: "cafe",
    nameAr: "كافيه ومختص",
    nameEn: "Specialty Cafe",
    sampleAr: "روستري كافيه",
    sampleEn: "Roastery Cafe",
    sloganAr: "قهوة مختصة محمّصة يومياً ومخبوزات طازجة",
    sloganEn: "Daily roasted specialty coffee & artisan pastries",
    defaultTemplate: "cafe",
    colorPresetId: "espresso",
    items: [
      { id: "c1", nameAr: "آيس سبانيش لاتيه", nameEn: "Iced Spanish Latte", price: 115 },
      { id: "c2", nameAr: "فلات وايت إثيوبي", nameEn: "Ethiopian Flat White", price: 90 },
      { id: "c3", nameAr: "كرواسون زبدة فرنسية", nameEn: "French Butter Croissant", price: 85 },
      { id: "c4", nameAr: "سان سيباستيان فستق", nameEn: "Pistachio San Sebastian", price: 165 },
    ],
  },
  {
    id: "restaurant",
    nameAr: "مطعم وجريل",
    nameEn: "Restaurant & Grill",
    sampleAr: "ميزون جريل",
    sampleEn: "Maison Grill",
    sloganAr: "مشويات فاخرة وستيك معتّق على الفحم",
    sloganEn: "Dry-aged steaks & charcoal-grilled fine dining",
    defaultTemplate: "dining",
    colorPresetId: "teal",
    items: [
      { id: "r1", nameAr: "ستيك ريب آي معتّق 300 جم", nameEn: "Dry-Aged Ribeye Steak", price: 490 },
      { id: "r2", nameAr: "ريش ضاني بالروزماري", nameEn: "Rosemary Lamb Ribs", price: 420 },
      { id: "r3", nameAr: "شيش طاووق على الفحم", nameEn: "Charcoal Shish Tawook", price: 245 },
      { id: "r4", nameAr: "سلطة سيزر بالدجاج", nameEn: "Grilled Chicken Caesar", price: 165 },
    ],
  },
  {
    id: "qsr",
    nameAr: "برجر وسريع",
    nameEn: "Burger & QSR",
    sampleAr: "أنجوس سماش هاوس",
    sampleEn: "Angus Smash House",
    sloganAr: "سماش برجر طازج 100% لحم أنجوس وصوصات بيتي",
    sloganEn: "Fresh 100% Angus smash burgers & signature sauces",
    defaultTemplate: "qsr",
    colorPresetId: "crimson",
    items: [
      { id: "q1", nameAr: "دبل سماش أنجوس برجر", nameEn: "Double Angus Smash", price: 235 },
      { id: "q2", nameAr: "تشيكن كريسبي سبايسي", nameEn: "Spicy Crispy Chicken", price: 185 },
      { id: "q3", nameAr: "ترافل مشروم سماش", nameEn: "Truffle Mushroom Smash", price: 255 },
      { id: "q4", nameAr: "فرايز مقرمشة بالتوابل", nameEn: "Seasoned Crispy Fries", price: 75 },
    ],
  },
  {
    id: "bakery",
    nameAr: "مخبز وحلويات",
    nameEn: "Bakery & Pastry",
    sampleAr: "لو بريوش بيكري",
    sampleEn: "Le Brioche Bakery",
    sloganAr: "تورت مناسبات ومخبوزات فرنسية طازجة يومياً",
    sloganEn: "Artisan French pastry & celebration cakes",
    defaultTemplate: "bakery",
    colorPresetId: "amber",
    items: [
      { id: "b1", nameAr: "تورتة شوكولاتة جاناش", nameEn: "Belgian Ganache Cake", price: 680 },
      { id: "b2", nameAr: "تارت التوت والفانيليا", nameEn: "Wild Berry Tart", price: 520 },
      { id: "b3", nameAr: "كرواسون لوز محمّص", nameEn: "Almond Croissant", price: 95 },
      { id: "b4", nameAr: "بوكس دوناتس 6 قطع", nameEn: "Assorted Donuts Box", price: 260 },
    ],
  },
  {
    id: "juice",
    nameAr: "عصائر وهيلثي",
    nameEn: "Juice & Healthy",
    sampleAr: "فريش لاب للعصائر",
    sampleEn: "Fresh Lab Juice Bar",
    sloganAr: "عصائر طبيعية 100% بدون سكر مضاف وبولز صحية",
    sloganEn: "100% cold-pressed juices, smoothies & bowls",
    defaultTemplate: "juice",
    colorPresetId: "green",
    items: [
      { id: "j1", nameAr: "سموذي مانجو وباشن فروت", nameEn: "Mango Passion Smoothie", price: 95 },
      { id: "j2", nameAr: "جرين ديتوكس أناناس وكيل", nameEn: "Green Glow Detox", price: 90 },
      { id: "j3", nameAr: "بولة الطاقة بالأفوكادو", nameEn: "Avocado Energy Bowl", price: 165 },
      { id: "j4", nameAr: "تروبيكال بيري شيك", nameEn: "Tropical Berry Shake", price: 105 },
    ],
  },
] as const;

export function tierBadgeStyle(tier: StudioPlanTier): string {
  if (tier === "pro_brand") {
    return "bg-[var(--founding-gold)]/16 border-[var(--founding-gold)]/45 text-[var(--founding-gold)]";
  }
  if (tier === "starter") {
    return "bg-[#38BDF8]/14 border-[#38BDF8]/40 text-[#7DD3FC]";
  }
  return "bg-white/[0.06] border-white/[0.14] text-[var(--text-secondary)]";
}

export function tierLabel(tier: StudioPlanTier, isRtl: boolean): string {
  if (tier === "pro_brand") return "Pro Brand ★";
  if (tier === "starter") return "Starter";
  return isRtl ? "مجاني" : "Free";
}

function hexToRgbString(hex: string): string {
  const clean = hex.replace("#", "").trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "24, 138, 194";
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  return `${r}, ${g}, ${b}`;
}

function downscaleLogoFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("Invalid image"));
      img.onload = () => {
        const maxSide = 220;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas unavailable"));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const webp = canvas.toDataURL("image/webp", 0.86);
        resolve(
          webp.startsWith("data:image/webp")
            ? webp
            : canvas.toDataURL("image/png")
        );
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function useLiveMenuStudioState(
  isRtl: boolean,
  externalPreset?: ExternalStudioPreset | null
) {
  const [activeTab, setActiveTab] = useState<StudioControlTab>("templates");
  const [tierFilter, setTierFilter] = useState<StudioTierFilter>("all");
  const [venueType, setVenueType] = useState<StudioVenueType>("cafe");
  const [templateId, setTemplateId] = useState<StudioTemplateId>("cafe");
  const [brandName, setBrandName] = useState("");
  const [slogan, setSlogan] = useState("");
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);
  const [logoError, setLogoError] = useState<string | null>(null);
  const [colors, setColors] = useState({
    primary: "#C68B59",
    secondary: "#2C1D14",
    accent: "#E6B17E",
  });
  const [colorMode, setColorMode] = useState<"light" | "dark">("dark");
  const [previewLocale, setPreviewLocale] = useState<"ar" | "en">(
    isRtl ? "ar" : "en"
  );
  const [items, setItems] = useState<StudioCustomItem[]>(() => [
    ...VENUE_PRESETS[0].items,
  ]);
  const [itemsCustomized, setItemsCustomized] = useState(false);

  const iframeRef = useRef<HTMLIFrameElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const blockedTimerRef = useRef<number | null>(null);
  const lastExternalNonceRef = useRef<number>(0);
  const [iframeKey, setIframeKey] = useState(0);
  const [connectionStatus, setConnectionStatus] =
    useState<PreviewConnectionStatus>("loading");

  const handleSelectVenue = useCallback((nextVenue: StudioVenueType) => {
    const preset =
      VENUE_PRESETS.find((v) => v.id === nextVenue) ?? VENUE_PRESETS[0];
    const palette =
      COLOR_PRESETS.find((c) => c.id === preset.colorPresetId) ??
      COLOR_PRESETS[0];
    setVenueType(nextVenue);
    setTemplateId(preset.defaultTemplate);
    setColors({
      primary: palette.primary,
      secondary: palette.secondary,
      accent: palette.accent,
    });
    setItems([...preset.items]);
    setItemsCustomized(false);
  }, []);

  // Support cross-chapter "Try in Studio ↑" triggers from Chapter 3 Storefront Cards
  useEffect(() => {
    if (!externalPreset || externalPreset.nonce === lastExternalNonceRef.current) {
      return;
    }
    lastExternalNonceRef.current = externalPreset.nonce;
    const preset =
      VENUE_PRESETS.find((v) => v.id === externalPreset.venueType) ??
      VENUE_PRESETS[0];
    const palette =
      COLOR_PRESETS.find((c) => c.id === preset.colorPresetId) ??
      COLOR_PRESETS[0];
    setVenueType(externalPreset.venueType);
    setTemplateId(externalPreset.templateId);
    setColors({
      primary: palette.primary,
      secondary: palette.secondary,
      accent: palette.accent,
    });
    setItems([...preset.items]);
    setItemsCustomized(false);
    setActiveTab("templates");
    setTierFilter("all");
  }, [externalPreset]);

  const iframeSrc = useMemo(() => {
    const qs = new URLSearchParams({
      tpl: "cafe",
      venue: "cafe",
      mode: "dark",
      primary: "C68B59",
      secondary: "2C1D14",
      accent: "E6B17E",
    });
    return `${PREVIEW_ORIGIN}/${previewLocale}/preview?${qs.toString()}`;
  }, [previewLocale]);

  const currentPayload = useMemo(
    () => ({
      venueType,
      templateId,
      brandName,
      slogan,
      logoDataUrl,
      colors,
      colorMode,
      planPreviewMode: "auto" as const,
      customItems: itemsCustomized ? items : undefined,
    }),
    [
      venueType,
      templateId,
      brandName,
      slogan,
      logoDataUrl,
      colors,
      colorMode,
      itemsCustomized,
      items,
    ]
  );

  const postUpdateToIframe = useCallback(
    (payloadToSend: typeof currentPayload) => {
      const win = iframeRef.current?.contentWindow;
      if (!win) return;
      try {
        win.postMessage(
          { type: "MOT7KM_PREVIEW_UPDATE", version: 1, payload: payloadToSend },
          PREVIEW_ORIGIN
        );
      } catch {
        // Ignore cross-origin timing glitches before iframe finishes loading
      }
    },
    []
  );

  const clearBlockedTimer = useCallback(() => {
    if (blockedTimerRef.current !== null) {
      window.clearTimeout(blockedTimerRef.current);
      blockedTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== PREVIEW_ORIGIN) return;
      if (event.data?.type === "MOT7KM_PREVIEW_READY") {
        clearBlockedTimer();
        setConnectionStatus("connected");
        postUpdateToIframe(currentPayload);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
      clearBlockedTimer();
    };
  }, [currentPayload, postUpdateToIframe, clearBlockedTimer]);

  useEffect(() => {
    if (connectionStatus !== "connected") return;
    postUpdateToIframe(currentPayload);
  }, [connectionStatus, currentPayload, postUpdateToIframe]);

  const handleIframeLoad = useCallback(() => {
    clearBlockedTimer();
    blockedTimerRef.current = window.setTimeout(() => {
      setConnectionStatus((prev) => (prev === "connected" ? prev : "blocked"));
    }, 2200);
  }, [clearBlockedTimer]);

  const handleRetryIframe = useCallback(() => {
    clearBlockedTimer();
    setConnectionStatus("loading");
    setIframeKey((prev) => prev + 1);
  }, [clearBlockedTimer]);

  const handleTogglePreviewLocale = useCallback(
    (nextLocale: "ar" | "en") => {
      setPreviewLocale((prev) => {
        if (prev === nextLocale) return prev;
        clearBlockedTimer();
        setConnectionStatus("loading");
        return nextLocale;
      });
    },
    [clearBlockedTimer]
  );

  const handleLogoUpload = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;
      setLogoError(null);

      if (!file.type.startsWith("image/")) {
        setLogoError(
          isRtl
            ? "يرجى اختيار ملف صورة (PNG أو JPG أو WebP)"
            : "Please choose an image file (PNG, JPG, or WebP)"
        );
        return;
      }
      if (file.size > 4 * 1024 * 1024) {
        setLogoError(
          isRtl ? "الحد الأقصى لحجم الشعار 4 ميجا" : "Max logo size is 4 MB"
        );
        return;
      }

      try {
        const dataUrl = await downscaleLogoFile(file);
        setLogoDataUrl(dataUrl);
      } catch {
        setLogoError(
          isRtl
            ? "تعذر قراءة الصورة، جرّب صورة أخرى"
            : "Could not read image, please try another file"
        );
      } finally {
        event.target.value = "";
      }
    },
    [isRtl]
  );

  const handleItemChange = useCallback(
    (id: string, field: "name" | "price", value: string) => {
      setItemsCustomized(true);
      setItems((prev) =>
        prev.map((item) => {
          if (item.id !== id) return item;
          if (field === "price") {
            const parsed = Number.parseFloat(value);
            return {
              ...item,
              price: Number.isFinite(parsed) && parsed >= 0 ? parsed : 0,
            };
          }
          return {
            ...item,
            nameAr: previewLocale === "ar" ? value : item.nameAr,
            nameEn: previewLocale === "en" ? value : item.nameEn,
          };
        })
      );
    },
    [previewLocale]
  );

  const handleAddItem = useCallback(() => {
    setItemsCustomized(true);
    setItems((prev) => {
      if (prev.length >= 8) return prev;
      const idx = prev.length + 1;
      return [
        ...prev,
        {
          id: `u-${Date.now()}`,
          nameAr: `صنف مميز ${idx}`,
          nameEn: `Signature Dish ${idx}`,
          price: 120,
        },
      ];
    });
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setItemsCustomized(true);
    setItems((prev) =>
      prev.length > 1 ? prev.filter((i) => i.id !== id) : prev
    );
  }, []);

  const handleResetItems = useCallback(() => {
    const preset =
      VENUE_PRESETS.find((v) => v.id === venueType) ?? VENUE_PRESETS[0];
    setItems([...preset.items]);
    setItemsCustomized(false);
  }, [venueType]);

  const activeVenue =
    VENUE_PRESETS.find((v) => v.id === venueType) ?? VENUE_PRESETS[0];
  const activeTemplate =
    ALL_TEMPLATES.find((t) => t.id === templateId) ?? ALL_TEMPLATES[0];
  const activeBrandLabel =
    brandName.trim() || (isRtl ? activeVenue.sampleAr : activeVenue.sampleEn);
  const brandCustomized = Boolean(brandName.trim() || slogan.trim() || logoDataUrl);
  const primaryRgb = useMemo(() => hexToRgbString(colors.primary), [colors.primary]);

  const standaloneUrl = useMemo(() => {
    const qs = new URLSearchParams({
      tpl: templateId,
      venue: venueType,
      mode: colorMode,
      primary: colors.primary.replace("#", ""),
      secondary: colors.secondary.replace("#", ""),
      accent: colors.accent.replace("#", ""),
    });
    if (brandName.trim()) qs.set("name", brandName.trim());
    if (slogan.trim()) qs.set("slogan", slogan.trim());
    return `${PREVIEW_ORIGIN}/${previewLocale}/preview?${qs.toString()}`;
  }, [
    templateId,
    venueType,
    colorMode,
    colors,
    brandName,
    slogan,
    previewLocale,
  ]);

  const handleAdoptDesign = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const cleanName = brandName.trim();
      const msg = isRtl
        ? `أهلاً متحكم، جرّبت المعاينة التفاعلية وعايز أجهّز منيو مطعمي${
            cleanName ? ` (${cleanName})` : ""
          } — النشاط: ${activeVenue.nameAr} — القالب: ${
            activeTemplate.nameAr
          } (${tierLabel(activeTemplate.tier, true)}) — اللون الأساسي: ${
            colors.primary
          }`
        : `Hello Mot7km, I tried the live menu preview and want to launch my menu${
            cleanName ? ` for ${cleanName}` : ""
          } — Category: ${activeVenue.nameEn} — Template: ${
            activeTemplate.nameEn
          } (${tierLabel(activeTemplate.tier, false)}) — Primary color: ${
            colors.primary
          }`;
      window.open(
        buildWhatsAppUrl(msg, getActiveRefCode()),
        "_blank",
        "noopener,noreferrer"
      );
    },
    [brandName, activeVenue, activeTemplate, colors.primary, isRtl]
  );

  const groupedTemplates = useMemo(
    () => [
      {
        tier: "pro_brand" as const,
        brandName: "Pro Brand",
        arPrefix: "باقة",
        arSuffix: "بدون شعارنا",
        enSuffix: "White-Label Specialized",
        items: ALL_TEMPLATES.filter((t) => t.tier === "pro_brand"),
      },
      {
        tier: "starter" as const,
        brandName: "Starter",
        arPrefix: "باقة",
        arSuffix: "مع سلة واتساب",
        enSuffix: "Pro + WhatsApp Cart",
        items: ALL_TEMPLATES.filter((t) => t.tier === "starter"),
      },
      {
        tier: "free" as const,
        brandName: "Free",
        arPrefix: "الباقة المجانية",
        arSuffix: "سريعة وبسيطة",
        enSuffix: "Quick Start Layouts",
        items: ALL_TEMPLATES.filter((t) => t.tier === "free"),
      },
    ],
    []
  );

  return {
    activeTab,
    setActiveTab,
    tierFilter,
    setTierFilter,
    venueType,
    templateId,
    setTemplateId,
    brandName,
    setBrandName,
    slogan,
    setSlogan,
    logoDataUrl,
    setLogoDataUrl,
    logoError,
    colors,
    setColors,
    colorMode,
    setColorMode,
    previewLocale,
    items,
    itemsCustomized,
    brandCustomized,
    activeBrandLabel,
    primaryRgb,
    iframeRef,
    fileInputRef,
    iframeKey,
    iframeSrc,
    connectionStatus,
    activeVenue,
    activeTemplate,
    standaloneUrl,
    groupedTemplates,
    handleSelectVenue,
    handleLogoUpload,
    handleItemChange,
    handleAddItem,
    handleRemoveItem,
    handleResetItems,
    handleAdoptDesign,
    handleTogglePreviewLocale,
    handleIframeLoad,
    handleRetryIframe,
  };
}

export type LiveMenuStudioController = ReturnType<typeof useLiveMenuStudioState>;

/** Guided 3-Step Micro-Stepper with spring active indicator & Teal completion ticks */
export function StudioStepperTabs({
  studio,
  isRtl,
  layoutPrefix,
}: {
  studio: LiveMenuStudioController;
  isRtl: boolean;
  layoutPrefix: string;
}) {
  const steps = [
    {
      id: "templates" as const,
      num: "01",
      icon: Layers,
      ar: "القالب (10)",
      en: "Template (10)",
      done: true,
    },
    {
      id: "brand" as const,
      num: "02",
      icon: Palette,
      ar: "الهوية واللوجو",
      en: "Brand & Logo",
      done: studio.brandCustomized,
    },
    {
      id: "items" as const,
      num: "03",
      icon: UtensilsCrossed,
      ar: "أصنافك وأسعارك",
      en: "Your Items",
      done: studio.itemsCustomized,
    },
  ] as const;

  return (
    <div
      role="tablist"
      aria-label={isRtl ? "خطوات تخصيص المنيو" : "Menu studio steps"}
      className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-[#040813]/85 border border-white/[0.09]"
    >
      {steps.map((step) => {
        const Icon = step.icon;
        const active = studio.activeTab === step.id;
        return (
          <button
            key={step.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => studio.setActiveTab(step.id)}
            className={`relative min-h-[44px] px-2.5 sm:px-3 rounded-xl inline-flex items-center justify-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
              active
                ? "text-white"
                : "text-[var(--text-secondary)] hover:text-white"
            }`}
          >
            {active && (
              <motion.span
                layoutId={`${layoutPrefix}-studio-step-pill`}
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
                className="absolute inset-0 rounded-xl bg-[var(--brand-ocean)]/46 border border-[#38BDF8]/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5 min-w-0">
              {step.done && step.id !== "templates" ? (
                <span className="w-4 h-4 rounded-full bg-[var(--growth-teal)]/25 border border-[var(--growth-teal)]/60 text-[var(--teal-soft)] flex items-center justify-center shrink-0">
                  <Check size={10} aria-hidden="true" />
                </span>
              ) : (
                <LtrNumber className="hidden xl:inline text-[10px] font-bold text-[var(--sky-soft)]">
                  {step.num}
                </LtrNumber>
              )}
              <Icon size={13.5} className="shrink-0" aria-hidden="true" />
              <span className="truncate">{isRtl ? step.ar : step.en}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Spring-animated Tier Filter + Orphan-free Visual Wireframe Cards */
export function TemplatesMatrixPanel({
  studio,
  isRtl,
  layoutPrefix,
  compact = false,
}: {
  studio: LiveMenuStudioController;
  isRtl: boolean;
  layoutPrefix: string;
  compact?: boolean;
}) {
  const filters: ReadonlyArray<{ id: StudioTierFilter; ar: string; en: string }> = [
    { id: "all", ar: "الكل (10)", en: "All (10)" },
    { id: "pro_brand", ar: "Pro Brand ★ (4)", en: "Pro Brand ★ (4)" },
    { id: "starter", ar: "Starter (3)", en: "Starter (3)" },
    { id: "free", ar: "مجاني (3)", en: "Free (3)" },
  ];

  const visibleGroups =
    studio.tierFilter === "all"
      ? studio.groupedTemplates
      : studio.groupedTemplates.filter((g) => g.tier === studio.tierFilter);

  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      {/* Spring Tier Filter Pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {filters.map((f) => {
          const active = studio.tierFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => studio.setTierFilter(f.id)}
              aria-pressed={active}
              className={`relative min-h-[38px] px-3 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${
                active
                  ? "text-white"
                  : "bg-white/[0.03] border border-white/[0.09] text-[var(--text-muted)] hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId={`${layoutPrefix}-tier-filter`}
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className={`absolute inset-0 rounded-full border ${
                    f.id === "pro_brand"
                      ? "bg-[var(--founding-gold)]/20 border-[var(--founding-gold)]/60"
                      : "bg-[var(--brand-ocean)]/38 border-[#38BDF8]/55"
                  }`}
                />
              )}
              <span className="relative z-10">{isRtl ? f.ar : f.en}</span>
            </button>
          );
        })}
      </div>

      {/* Orphan-Free @container Grouped Wireframe Cards */}
      <div className={compact ? "space-y-3" : "space-y-4"}>
        {visibleGroups.map((group) => {
          const colsClass =
            group.items.length === 4
              ? "grid-cols-1 @[24rem]:grid-cols-2"
              : "grid-cols-1 @[24rem]:grid-cols-2 @[34rem]:grid-cols-3";
          return (
            <div key={group.tier} className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-white shrink-0">
                  {group.tier === "pro_brand" && (
                    <Crown
                      size={12.5}
                      className="text-[var(--founding-gold)] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  {isRtl ? (
                    <>
                      <span>{group.arPrefix}</span>
                      <span
                        dir="ltr"
                        className="font-latin font-bold [unicode-bidi:isolate] text-[var(--sky-soft)]"
                      >
                        {group.brandName}
                      </span>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span className="font-medium text-[var(--text-muted)]">
                        {group.arSuffix}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="font-latin font-bold text-[var(--sky-soft)]">
                        {group.brandName}
                      </span>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span className="font-medium text-[var(--text-muted)]">
                        {group.enSuffix}
                      </span>
                    </>
                  )}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 bg-gradient-to-l rtl:bg-gradient-to-r from-transparent via-white/[0.08] to-white/[0.12]"
                />
                <LtrNumber className="text-[10.5px] font-bold text-[var(--text-muted)] shrink-0">
                  {`0${group.items.length}`}
                </LtrNumber>
              </div>

              <div className={`grid ${colsClass} gap-2`}>
                {group.items.map((tpl) => {
                  const selected = studio.templateId === tpl.id;
                  const accent =
                    tpl.tier === "pro_brand"
                      ? "#F3D98B"
                      : tpl.tier === "starter"
                        ? "#38BDF8"
                        : "#94A3B8";
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => studio.setTemplateId(tpl.id)}
                      aria-pressed={selected}
                      className={`group/tpl text-start p-2.5 rounded-xl border transition-all duration-200 cursor-pointer flex items-center gap-2.5 ${
                        selected
                          ? tpl.tier === "pro_brand"
                            ? "bg-[var(--founding-gold)]/12 border-[var(--founding-gold)]/65 shadow-[0_0_20px_rgba(212,175,55,0.16)]"
                            : "bg-[var(--brand-ocean)]/26 border-[#38BDF8]/65 shadow-[0_0_20px_rgba(56,189,248,0.18)]"
                          : "bg-[#040813]/75 hover:bg-white/[0.045] border-white/[0.09] hover:border-white/[0.20]"
                      }`}
                    >
                      <TemplateWireframeThumb
                        templateId={tpl.id}
                        accentColor={accent}
                        active={selected}
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-display font-bold text-xs text-white truncate">
                            {isRtl ? tpl.nameAr : tpl.nameEn}
                          </span>
                          {selected && (
                            <span className="w-4 h-4 rounded-full bg-[#38BDF8]/25 border border-[#38BDF8]/65 flex items-center justify-center text-[#7DD3FC] shrink-0">
                              <Check size={9.5} aria-hidden="true" />
                            </span>
                          )}
                        </div>
                        <p className="text-[10.5px] text-[var(--text-secondary)] leading-snug line-clamp-1 mt-0.5">
                          {isRtl ? tpl.descAr : tpl.descEn}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function BrandEditorFields({
  studio,
  isRtl,
}: {
  studio: LiveMenuStudioController;
  isRtl: boolean;
}) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 @[28rem]:grid-cols-2 gap-3">
        <div>
          <label
            htmlFor="studio-brand-name"
            className="block text-xs font-bold text-[var(--text-secondary)] mb-1.5"
          >
            {isRtl ? "اسم المطعم أو الكافيه" : "Restaurant or Cafe Name"}
          </label>
          <input
            id="studio-brand-name"
            type="text"
            maxLength={60}
            value={studio.brandName}
            onChange={(e) => studio.setBrandName(e.target.value)}
            placeholder={
              isRtl ? studio.activeVenue.sampleAr : studio.activeVenue.sampleEn
            }
            className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)] focus:border-transparent"
          />
        </div>

        <div>
          <label
            htmlFor="studio-brand-slogan"
            className="block text-xs font-bold text-[var(--text-secondary)] mb-1.5"
          >
            {isRtl ? "وصف مختصر (اختياري)" : "Tagline (Optional)"}
          </label>
          <input
            id="studio-brand-slogan"
            type="text"
            maxLength={120}
            value={studio.slogan}
            onChange={(e) => studio.setSlogan(e.target.value)}
            placeholder={
              isRtl ? studio.activeVenue.sloganAr : studio.activeVenue.sloganEn
            }
            className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#040813]/85 border border-white/[0.14] text-base sm:text-sm text-white placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)] focus:border-transparent"
          />
        </div>
      </div>

      {/* Client-side Logo Upload */}
      <div className="rounded-2xl bg-[#040813]/75 border border-white/[0.10] p-3.5 flex flex-col @[26rem]:flex-row @[26rem]:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/[0.14] flex items-center justify-center overflow-hidden shrink-0">
            {studio.logoDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={studio.logoDataUrl}
                alt={studio.brandName || "Logo"}
                className="w-full h-full object-cover"
              />
            ) : (
              <Store
                size={18}
                className="text-[var(--sky-soft)]"
                aria-hidden="true"
              />
            )}
          </div>
          <div className="min-w-0">
            <div className="text-xs font-bold text-white">
              {isRtl ? "شعار مطعمك (Logo)" : "Your Restaurant Logo"}
            </div>
            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">
              {isRtl
                ? "يُعرض فوراً على المنيو محلياً بدون حفظ على السيرفر."
                : "Rendered locally in your preview — never uploaded."}
            </p>
            {studio.logoError && (
              <p className="text-[11px] text-[var(--color-danger)] mt-1">
                {studio.logoError}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <input
            ref={studio.fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={studio.handleLogoUpload}
            className="sr-only"
          />
          <button
            type="button"
            onClick={() => studio.fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-[var(--brand-ocean)]/35 hover:bg-[var(--brand-ocean)]/50 border border-[#38BDF8]/45 text-xs font-bold text-white transition-colors cursor-pointer"
          >
            <ImagePlus size={14} aria-hidden="true" />
            <span>
              {studio.logoDataUrl
                ? isRtl
                  ? "تغيير الشعار"
                  : "Change Logo"
                : isRtl
                  ? "رفع شعارك"
                  : "Upload Logo"}
            </span>
          </button>
          {studio.logoDataUrl && (
            <button
              type="button"
              onClick={() => studio.setLogoDataUrl(null)}
              aria-label={isRtl ? "إزالة الشعار" : "Remove logo"}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-white/[0.05] hover:bg-[var(--color-danger)]/20 border border-white/[0.10] text-[var(--text-secondary)] hover:text-[var(--color-danger)] transition-colors cursor-pointer"
            >
              <Trash2 size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Curated Palettes + @container-safe Hex Pickers */}
      <div className="space-y-2.5">
        <span className="block text-xs font-bold text-[var(--text-secondary)]">
          {isRtl
            ? "باليتات ألوان جاهزة أو اختر ألوان اللوجو"
            : "Curated Brand Palettes or Exact Custom Hex"}
        </span>

        <div className="flex flex-wrap gap-1.5">
          {COLOR_PRESETS.map((preset) => {
            const active =
              studio.colors.primary.toLowerCase() ===
              preset.primary.toLowerCase();
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() =>
                  studio.setColors({
                    primary: preset.primary,
                    secondary: preset.secondary,
                    accent: preset.accent,
                  })
                }
                className={`inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-full border text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "bg-white/[0.10] border-white/50 text-white"
                    : "bg-white/[0.03] hover:bg-white/[0.07] border-white/[0.10] text-[var(--text-secondary)]"
                }`}
              >
                <span className="inline-flex -space-x-1 rtl:space-x-reverse">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/40"
                    style={{ backgroundColor: preset.primary }}
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/40"
                    style={{ backgroundColor: preset.accent }}
                  />
                </span>
                <span>{isRtl ? preset.nameAr : preset.nameEn}</span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 @[22rem]:grid-cols-3 gap-2 pt-0.5">
          {(
            [
              { key: "primary" as const, ar: "الأساسي", en: "Primary" },
              { key: "secondary" as const, ar: "الهيدر", en: "Header" },
              { key: "accent" as const, ar: "التمييز", en: "Accent" },
            ] as const
          ).map((field) => (
            <label
              key={field.key}
              className="flex items-center gap-2 p-2 rounded-xl bg-[#040813]/80 border border-white/[0.10] cursor-pointer hover:border-white/[0.22] transition-colors min-w-0 min-h-[48px]"
            >
              <input
                type="color"
                value={studio.colors[field.key]}
                onChange={(e) =>
                  studio.setColors((prev) => ({
                    ...prev,
                    [field.key]: e.target.value.toUpperCase(),
                  }))
                }
                className="w-7 h-7 rounded-lg border-0 bg-transparent cursor-pointer shrink-0"
              />
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-white truncate">
                  {isRtl ? field.ar : field.en}
                </div>
                <LtrNumber className="text-[10px] text-[var(--text-muted)] block truncate">
                  {studio.colors[field.key]}
                </LtrNumber>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ItemsEditorFields({
  studio,
  isRtl,
}: {
  studio: LiveMenuStudioController;
  isRtl: boolean;
}) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs text-[var(--text-secondary)]">
          {isRtl
            ? "عدّل أسماء وأسعار أصنافك وشاهدها تتحدث فوراً:"
            : "Edit dish names & prices and watch the menu update live:"}
        </span>
        {studio.itemsCustomized && (
          <button
            type="button"
            onClick={studio.handleResetItems}
            className="inline-flex items-center gap-1 min-h-[38px] text-xs font-semibold text-[var(--sky-soft)] hover:text-white cursor-pointer"
          >
            <RotateCcw size={12} aria-hidden="true" />
            <span>{isRtl ? "استرجاع الافتراضي" : "Reset defaults"}</span>
          </button>
        )}
      </div>

      <div className="space-y-2 max-h-[300px] overflow-y-auto overscroll-contain pe-1">
        {studio.items.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center gap-2 p-2 rounded-xl bg-[#040813]/80 border border-white/[0.09]"
          >
            <LtrNumber className="w-5 text-center text-[11px] font-bold text-[var(--text-muted)] shrink-0">
              {String(idx + 1).padStart(2, "0")}
            </LtrNumber>

            <input
              type="text"
              value={studio.previewLocale === "ar" ? item.nameAr : item.nameEn}
              onChange={(e) =>
                studio.handleItemChange(item.id, "name", e.target.value)
              }
              aria-label={isRtl ? "اسم الصنف" : "Dish name"}
              className="flex-1 min-w-0 min-h-[44px] px-2.5 rounded-lg bg-white/[0.04] border border-white/[0.10] text-base sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)]"
            />

            <div className="relative w-24 shrink-0">
              <input
                type="number"
                min={0}
                max={99999}
                value={item.price}
                onChange={(e) =>
                  studio.handleItemChange(item.id, "price", e.target.value)
                }
                aria-label={isRtl ? "السعر" : "Price"}
                dir="ltr"
                className="w-full min-h-[44px] ps-2 pe-7 rounded-lg bg-white/[0.04] border border-white/[0.10] text-base sm:text-sm font-mono text-white focus:outline-none focus:ring-2 focus:ring-[var(--mot7km-glow)]"
              />
              <span className="pointer-events-none absolute inset-y-0 end-2 flex items-center text-[10px] text-[var(--text-muted)]">
                {studio.previewLocale === "ar" ? "ج.م" : "EGP"}
              </span>
            </div>

            <button
              type="button"
              onClick={() => studio.handleRemoveItem(item.id)}
              disabled={studio.items.length <= 1}
              aria-label={isRtl ? "حذف الصنف" : "Delete item"}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg bg-white/[0.03] hover:bg-[var(--color-danger)]/20 border border-white/[0.08] text-[var(--text-muted)] hover:text-[var(--color-danger)] disabled:opacity-35 transition-colors cursor-pointer shrink-0"
            >
              <Trash2 size={13.5} aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      {studio.items.length < 8 && (
        <button
          type="button"
          onClick={studio.handleAddItem}
          className="w-full min-h-[44px] rounded-xl border border-dashed border-[#38BDF8]/40 bg-[#38BDF8]/[0.06] hover:bg-[#38BDF8]/[0.12] text-xs font-bold text-[#7DD3FC] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus size={14} aria-hidden="true" />
          <span>{isRtl ? "أضف صنف جديد" : "Add another item"}</span>
        </button>
      )}
    </div>
  );
}

/** Live Summary Strip + Conversion Actions */
export function ConversionActions({
  studio,
  isRtl,
  stacked = false,
}: {
  studio: LiveMenuStudioController;
  isRtl: boolean;
  stacked?: boolean;
}) {
  return (
    <div className="pt-3.5 border-t border-white/[0.09] space-y-2.5">
      {/* Live Selection Receipt Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#040813]/75 border border-white/[0.07] text-[11px]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-3 h-3 rounded-full border border-white/40 shrink-0"
            style={{ backgroundColor: studio.colors.primary }}
            aria-hidden="true"
          />
          <span className="font-bold text-white truncate">
            {studio.activeBrandLabel}
          </span>
          <span aria-hidden="true" className="text-white/25">
            ·
          </span>
          <span className="text-[var(--text-secondary)] truncate">
            {isRtl ? studio.activeTemplate.nameAr : studio.activeTemplate.nameEn}
          </span>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full border text-[10px] font-bold shrink-0 ${tierBadgeStyle(
            studio.activeTemplate.tier
          )}`}
        >
          {tierLabel(studio.activeTemplate.tier, isRtl)}
        </span>
      </div>

      <div
        className={`flex ${
          stacked ? "flex-col" : "flex-col sm:flex-row"
        } items-stretch sm:items-center gap-2.5`}
      >
        <button
          type="submit"
          className="flex-1 min-h-[48px] px-4 sm:px-5 rounded-xl btn-whatsapp-solid font-display font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <MessageCircle size={16} aria-hidden="true" />
          <span>
            {isRtl
              ? "اعتمد التصميم ده وابدأ 14 يوم مجاناً"
              : "Launch With This Design — 14 Days Free"}
          </span>
          <ArrowRight
            size={14}
            className="rtl:rotate-180 shrink-0"
            aria-hidden="true"
          />
        </button>

        <a
          href={studio.standaloneUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[48px] px-4 rounded-xl btn-secondary font-display font-semibold text-xs inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <span>{isRtl ? "افتح بشاشة كاملة" : "Open Fullscreen"}</span>
          <ExternalLink size={13.5} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

/** Premium Titanium iPhone Hardware Bezel (Tablet/Desktop) or Frameless Full-Width Live Surface (Mobile) */
export function LivePhoneStage({
  studio,
  isRtl,
  frameless = false,
  enableTouchScrollGuard = false,
  showTryHints = true,
}: {
  studio: LiveMenuStudioController;
  isRtl: boolean;
  frameless?: boolean;
  enableTouchScrollGuard?: boolean;
  showTryHints?: boolean;
}) {
  const isBlocked = studio.connectionStatus === "blocked";
  const isLoading = studio.connectionStatus === "loading";
  const [touchUnlocked, setTouchUnlocked] = useState(false);

  const iframeSurface = (
    <>
      {isLoading && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#070D1D] text-center px-6">
          <Loader2
            size={24}
            className="text-[var(--mot7km-glow)] animate-spin"
            aria-hidden="true"
          />
          <div className="text-xs font-bold text-white">
            {isRtl
              ? "جاري تحميل محرك المنيو الحقيقي..."
              : "Loading real Mot7km menu engine..."}
          </div>
          <p className="text-[11px] text-[var(--text-muted)] max-w-[26ch]">
            {isRtl
              ? "نفس صفحة menu.mot7km.store الفعلية بكل الـ 10 قوالب."
              : "The exact live menu.mot7km.store renderer with all 10 templates."}
          </p>
        </div>
      )}

      {isBlocked && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3.5 bg-[#070D1D] text-center px-6">
          <span className="w-12 h-12 rounded-2xl bg-[var(--brand-ocean)]/20 border border-[#38BDF8]/40 text-[var(--sky-soft)] flex items-center justify-center">
            <WifiOff size={22} aria-hidden="true" />
          </span>
          <div className="space-y-1.5">
            <div className="font-display font-bold text-sm text-white">
              {isRtl
                ? "تعذر الاتصال بمحرك المعاينة المدمج"
                : "Embedded preview engine unreachable"}
            </div>
            <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed max-w-[30ch] mx-auto">
              {isRtl
                ? "جرّب إعادة التحميل أو افتح المعاينة الكاملة مباشرة في تاب جديد."
                : "Retry loading or open the full interactive preview in a new tab."}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <button
              type="button"
              onClick={studio.handleRetryIframe}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl btn-primary font-display font-bold text-xs cursor-pointer"
            >
              <RefreshCw size={13.5} aria-hidden="true" />
              <span>{isRtl ? "إعادة المحاولة" : "Retry"}</span>
            </button>
            <a
              href={studio.standaloneUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 rounded-xl btn-secondary font-display font-semibold text-xs"
            >
              <span>{isRtl ? "افتح في تاب جديد" : "Open Tab"}</span>
              <ExternalLink size={12.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Mobile Touch Scroll-Guard: prevents accidental iframe scroll-trapping */}
      {enableTouchScrollGuard &&
        studio.connectionStatus === "connected" &&
        !touchUnlocked && (
          <button
            type="button"
            onClick={() => setTouchUnlocked(true)}
            className="absolute inset-0 z-10 flex items-end justify-center pb-6 bg-gradient-to-t from-[#050914]/82 via-transparent to-transparent cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full bg-[#070D1D]/92 backdrop-blur-xl border border-[#38BDF8]/55 shadow-[0_12px_32px_rgba(2,6,23,0.85)] text-xs font-bold text-white">
              <Hand size={14} className="text-[#7DD3FC]" aria-hidden="true" />
              <span>
                {isRtl
                  ? "اضغط للتصفح والتفاعل جوه المنيو"
                  : "Tap to scroll & test inside menu"}
              </span>
            </span>
          </button>
        )}

      {enableTouchScrollGuard &&
        studio.connectionStatus === "connected" &&
        touchUnlocked && (
          <button
            type="button"
            onClick={() => setTouchUnlocked(false)}
            className="absolute top-2.5 end-2.5 z-20 inline-flex items-center gap-1.5 min-h-[38px] px-3 rounded-full bg-[#050914]/90 backdrop-blur-md border border-white/25 text-[11px] font-bold text-white shadow-lg cursor-pointer"
          >
            <Lock size={12} className="text-[var(--sky-soft)]" aria-hidden="true" />
            <span>{isRtl ? "قفل التصفح" : "Lock Scroll"}</span>
          </button>
        )}

      <iframe
        key={`${studio.iframeSrc}-${studio.iframeKey}`}
        ref={studio.iframeRef}
        src={studio.iframeSrc}
        title={
          isRtl
            ? "معاينة منيو متحكم الحقيقية التفاعلية"
            : "Interactive Mot7km live menu preview"
        }
        loading="lazy"
        onLoad={studio.handleIframeLoad}
        className={`w-full h-full border-0 bg-transparent ${
          enableTouchScrollGuard && !touchUnlocked
            ? "pointer-events-none"
            : "pointer-events-auto"
        }`}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
      />
    </>
  );

  const controlsCluster = (
    <div className="flex items-center gap-1.5 shrink-0">
      <div
        role="group"
        aria-label={isRtl ? "وضع ألوان المنيو" : "Menu color mode"}
        className="inline-flex items-center p-0.5 rounded-lg bg-white/[0.05] border border-white/[0.10]"
      >
        <button
          type="button"
          onClick={() => studio.setColorMode("light")}
          aria-label={isRtl ? "وضع نهاري للمنيو" : "Light menu preview"}
          aria-pressed={studio.colorMode === "light"}
          className={`min-w-[36px] min-h-[36px] rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${
            studio.colorMode === "light"
              ? "bg-white text-[#050914]"
              : "text-[var(--text-muted)] hover:text-white"
          }`}
        >
          <Sun size={13.5} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => studio.setColorMode("dark")}
          aria-label={isRtl ? "وضع ليلي للمنيو" : "Dark menu preview"}
          aria-pressed={studio.colorMode === "dark"}
          className={`min-w-[36px] min-h-[36px] rounded-md inline-flex items-center justify-center transition-colors cursor-pointer ${
            studio.colorMode === "dark"
              ? "bg-[var(--brand-ocean)] text-white"
              : "text-[var(--text-muted)] hover:text-white"
          }`}
        >
          <Moon size={13.5} aria-hidden="true" />
        </button>
      </div>

      <button
        type="button"
        onClick={() =>
          studio.handleTogglePreviewLocale(
            studio.previewLocale === "ar" ? "en" : "ar"
          )
        }
        aria-label={
          isRtl ? "تبديل لغة المنيو المعروض" : "Toggle preview menu language"
        }
        className="min-h-[38px] px-2.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.10] border border-white/[0.10] text-[11px] font-bold text-white inline-flex items-center gap-1 cursor-pointer"
      >
        <Languages
          size={13}
          className="text-[var(--sky-soft)]"
          aria-hidden="true"
        />
        <LtrNumber>{studio.previewLocale === "ar" ? "EN" : "عربي"}</LtrNumber>
      </button>

      <a
        href={studio.standaloneUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isRtl ? "فتح المعاينة بشاشة كاملة" : "Open fullscreen preview"}
        className="inline-flex items-center justify-center min-w-[38px] min-h-[38px] rounded-lg bg-white/[0.05] hover:bg-white/[0.10] border border-white/[0.10] text-[var(--text-secondary)] hover:text-white transition-colors"
      >
        <ExternalLink size={13.5} aria-hidden="true" />
      </a>
    </div>
  );

  const tryHintsBar = showTryHints && (
    <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10.5px] text-[var(--text-secondary)]">
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.035] border border-white/[0.08]">
        <SlidersHorizontal
          size={11}
          className="text-[var(--sky-soft)]"
          aria-hidden="true"
        />
        <span>{isRtl ? "اضغط على أي صنف" : "Tap any dish"}</span>
      </span>
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.035] border border-white/[0.08]">
        <Sparkles
          size={11}
          className="text-[var(--teal-soft)]"
          aria-hidden="true"
        />
        <span>{isRtl ? "خصّص الإضافات" : "Customize add-ons"}</span>
      </span>
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.035] border border-white/[0.08]">
        <ShoppingBag
          size={11}
          className="text-[var(--color-whatsapp)]"
          aria-hidden="true"
        />
        <span>{isRtl ? "جرّب سلة واتساب" : "Test WhatsApp cart"}</span>
      </span>
    </div>
  );

  // Mobile Frameless Mode (Option M1): Zero fake phone bezel — full-width crisp Obsidian live surface!
  if (frameless) {
    return (
      <div className="relative flex flex-col items-center gap-2.5 w-full">
        <div
          className="w-full rounded-2xl p-[1.5px] shadow-[0_20px_54px_rgba(2,6,23,0.78)] transition-all duration-500"
          style={{
            background: `linear-gradient(155deg, rgba(${studio.primaryRgb}, 0.52) 0%, rgba(255,255,255,0.16) 40%, rgba(255,255,255,0.06) 100%)`,
          }}
        >
          <div className="rounded-[14.5px] bg-[#060B18] overflow-hidden">
            {/* Clean Compact Live Bar (Replaces fake 9:41 bezel on real phones) */}
            <div className="px-3 py-2 bg-[#070D1D]/95 border-b border-white/[0.08] flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 min-w-0">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    isBlocked
                      ? "bg-[var(--founding-gold)]"
                      : "bg-[var(--teal-soft)] animate-pulse"
                  }`}
                  aria-hidden="true"
                />
                <span className="text-xs font-bold text-white truncate">
                  {isRtl
                    ? studio.activeTemplate.nameAr
                    : studio.activeTemplate.nameEn}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full border text-[10px] font-bold shrink-0 ${tierBadgeStyle(
                    studio.activeTemplate.tier
                  )}`}
                >
                  {tierLabel(studio.activeTemplate.tier, isRtl)}
                </span>
              </div>

              {controlsCluster}
            </div>

            {/* Full-Width Unframed Live Menu Viewport */}
            <div className="relative studio-mobile-live-screen overflow-hidden bg-[#0B0F19]">
              {iframeSurface}
            </div>
          </div>
        </div>

        {tryHintsBar}
      </div>
    );
  }

  // Tablet & Desktop: Authentic Titanium Hardware Bezel driven by .studio-phone-stage CSS Matrix
  return (
    <div className="studio-phone-stage relative flex flex-col items-center gap-2.5 w-full">
      {/* Whisper Brand-Echo Ambient Pedestal Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 top-6 bottom-6 -z-10 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 68% 58% at 50% 48%, rgba(${studio.primaryRgb}, 0.16) 0%, rgba(24, 138, 194, 0.06) 52%, transparent 76%)`,
        }}
      />

      {/* Native-Sized Titanium Mobile Device Frame (inner screen = exact --phone-w × --phone-h) */}
      <div className="relative studio-phone-frame">
        {/* Subtle Titanium Hardware Side Buttons */}
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -start-[2.5px] top-24 w-[2.5px] h-7 rounded-s-sm bg-white/25"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -start-[2.5px] top-36 w-[2.5px] h-11 rounded-s-sm bg-white/20"
        />
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -end-[2.5px] top-32 w-[2.5px] h-14 rounded-e-sm bg-white/22"
        />

        <div
          className="w-full rounded-[40px] p-[2px] shadow-[0_34px_86px_rgba(2,6,23,0.95)] transition-all duration-500"
          style={{
            background: `linear-gradient(155deg, rgba(${studio.primaryRgb}, 0.55) 0%, rgba(255,255,255,0.22) 34%, rgba(255,255,255,0.06) 100%)`,
          }}
        >
          <div className="rounded-[38px] bg-[#060B18] p-2 overflow-hidden">
            {/* Phone Status Bar + Dynamic Island */}
            <div className="flex items-center justify-between px-4 pt-0.5 pb-1.5 text-[10.5px] text-[var(--text-secondary)]">
              <LtrNumber className="font-bold text-white">9:41</LtrNumber>
              <div
                aria-hidden="true"
                className="w-20 h-4.5 rounded-full bg-black border border-white/[0.08] flex items-center justify-end pe-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#1E3A8A]/70" />
              </div>
              <LtrNumber className="text-[10px] text-[var(--sky-soft)]">
                menu.mot7km.store
              </LtrNumber>
            </div>

            {/* Embedded Real Mot7km Menu Engine (Exact Native --phone-w × --phone-h) */}
            <div className="relative studio-phone-screen rounded-[28px] overflow-hidden bg-[#0B0F19] ring-1 ring-inset ring-white/[0.10]">
              {iframeSurface}
            </div>

            <div
              aria-hidden="true"
              className="w-24 h-1 rounded-full bg-white/[0.22] mx-auto mt-2"
            />
          </div>
        </div>
      </div>

      {/* Sleek Bottom Hardware Dock (Pixel-aligned with phone bezel width!) */}
      <div className="studio-phone-frame rounded-2xl bg-[#070D1D]/92 backdrop-blur-xl border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_32px_rgba(2,6,23,0.65)] px-3 py-1.5 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 min-w-0">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              isBlocked
                ? "bg-[var(--founding-gold)]"
                : "bg-[var(--teal-soft)] animate-pulse"
            }`}
            aria-hidden="true"
          />
          <span className="text-[11px] font-bold text-white truncate">
            {isRtl ? studio.activeTemplate.nameAr : studio.activeTemplate.nameEn}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full border text-[10px] font-bold shrink-0 ${tierBadgeStyle(
              studio.activeTemplate.tier
            )}`}
          >
            {tierLabel(studio.activeTemplate.tier, isRtl)}
          </span>
        </div>

        {controlsCluster}
      </div>

      {tryHintsBar}
    </div>
  );
}
