"use client";

import { I18nextProvider } from "react-i18next";
import i18n from "@/lib/i18n";
import { useEffect } from "react";

export default function I18nProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    const saved = window.localStorage.getItem("lang");
    const lang: "ar" | "en" = saved === "en" ? "en" : "ar";

    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = lang;

    const handleLanguageChange = (lng: string) => {
      const normalized = lng.startsWith("en") ? "en" : "ar";
      document.documentElement.dir = normalized === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = normalized;
      window.localStorage.setItem("lang", normalized);
    };

    i18n.on("languageChanged", handleLanguageChange);
    return () => {
      i18n.off("languageChanged", handleLanguageChange);
    };
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
