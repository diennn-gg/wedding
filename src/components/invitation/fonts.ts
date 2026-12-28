import { Allura, Dancing_Script, Be_Vietnam_Pro, Cormorant_Garamond, EB_Garamond, Great_Vibes, Montserrat, Playball, Playfair_Display } from "next/font/google";

// next/font needs literal options. Only the body font is preloaded; the rest load on demand.
const body = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], variable: "--font-body-vn", weight: ["300", "400", "500", "600"] });
const greatVibes = Great_Vibes({ subsets: ["latin", "vietnamese"], preload: false, variable: "--font-great-vibes", weight: "400" });
const allura = Allura({ subsets: ["latin", "vietnamese"], preload: false, variable: "--font-allura", weight: "400" });
const playball = Playball({ subsets: ["latin", "vietnamese"], preload: false, variable: "--font-playball", weight: "400" });
const cormorant = Cormorant_Garamond({ subsets: ["latin", "vietnamese"], preload: false, variable: "--font-cormorant", weight: ["300", "400", "500", "600", "700"] });
const garamond = EB_Garamond({ subsets: ["latin", "vietnamese"], preload: false, variable: "--font-garamond", weight: ["400", "500", "600", "700"] });
const hand = Dancing_Script({ subsets: ["latin", "vietnamese"], preload: false, variable: "--font-hand", weight: ["500", "600"] });
const playfair = Playfair_Display({ subsets: ["latin", "vietnamese"], preload: false, variable: "--font-playfair" });
const montserrat = Montserrat({ subsets: ["latin", "vietnamese"], preload: false, variable: "--font-montserrat", weight: ["500", "700", "800"] });

export const fontClasses = [body, hand, greatVibes, allura, playball, cormorant, garamond, playfair, montserrat]
  .map((f) => f.variable).join(" ");
