import type { StaticImageData } from "next/image";
import moussaka from "@/public/dish-moussaka.jpg";
import salad from "@/public/dish-salad.jpg";
import souvlaki from "@/public/dish-souvlaki.jpg";

// Maps a featured dish `id` (data/menu.json) to its photo. A static import
// lets Next read the size and make the blur placeholder at build time.
export const dishPhotos: Record<string, StaticImageData> = {
  "1": moussaka,
  "2": salad,
  "3": souvlaki,
};
