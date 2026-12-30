import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    ar: { translation: {} },
    en: { translation: {} },
  },
  lng: "ar",
  fallbackLng: "ar",
  debug: false,
  interpolation: { escapeValue: false },
});

export default i18n;
