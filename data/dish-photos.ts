import type { StaticImageData } from "next/image";
import moussaka from "@/src/assets/images/clay-pot-dish.jpg";
import salad from "@/src/assets/images/greek-salad-bowl.jpg";
import calamari from "@/src/assets/images/fried-calamari.jpg";

// Maps a featured dish `id` (data/menu.json) to its photo. A static import
// lets Next read the size and make the blur placeholder at build time.
export const dishPhotos: Record<string, StaticImageData> = {
  "1": moussaka,
  "2": salad,
  "9": calamari,
};
