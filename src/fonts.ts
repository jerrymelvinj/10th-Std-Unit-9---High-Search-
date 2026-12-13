import { loadFont as loadTamil } from "@remotion/google-fonts/NotoSerifTamil";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

export const { fontFamily: TAMIL_FONT } = loadTamil("normal", {
  weights: ["500", "700", "800"],
  subsets: ["tamil", "latin"],
});

export const { fontFamily: SANS_FONT } = loadJakarta("normal", {
  weights: ["400", "500", "700", "800"],
  subsets: ["latin"],
});

export const tamilStack = `${TAMIL_FONT}, "Noto Sans Tamil", serif`;
export const sansStack = `${SANS_FONT}, system-ui, sans-serif`;
