import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "متحكم | Mot7km — Smart Business Control",
    short_name: "Mot7km",
    description:
      "حوّل منيو مطعمك الورقي لمنيو QR ذكي بألوان اللوجو بالذكاء الاصطناعي في 3 دقايق، مع تعديل أسعار جماعي Undo 24h وطلبات واتساب بـ 0% عمولة.",
    start_url: "/",
    display: "standalone",
    background_color: "#050914",
    theme_color: "#050914",
    lang: "ar",
    dir: "rtl",
    orientation: "portrait",
    categories: ["business", "food", "productivity"],
    id: `${BRAND.domain}/`,
    icons: [
      {
        src: "/favicons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/favicons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/favicons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
