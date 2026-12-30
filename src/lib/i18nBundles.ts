import ar from "@/messages/ar/common.json";
import en from "@/messages/en/common.json";
import i18n from "@/lib/i18n";

let registered = false;

/**
 * Registers full AR/EN JSON bundles strictly on routes that call `t(...)`
 * (e.g. /privacy, /terms, /usage), keeping 139 KB of JSON out of the root
 * homepage and marketing bundles while preserving 100% SSR HTML.
 */
export function ensureFullTranslations() {
  if (registered) return;
  i18n.addResourceBundle("ar", "translation", ar, true, true);
  i18n.addResourceBundle("en", "translation", en, true, true);
  registered = true;
}
