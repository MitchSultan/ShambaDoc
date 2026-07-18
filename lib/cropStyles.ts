import type { Crop } from "@/lib/posts";

export const CROP_STYLES: Record<Crop, { text: string; border: string }> = {
  Maize: { text: "text-amber", border: "border-amber/40" },
  Avocado: { text: "text-teal", border: "border-teal/40" },
  Tomato: { text: "text-rust", border: "border-rust/40" },
  General: { text: "text-forest", border: "border-forest/40" },
};