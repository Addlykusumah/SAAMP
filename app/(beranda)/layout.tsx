import "@fontsource/instrument-sans/600.css";
import "@fontsource/instrument-sans/700.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/red-hat-mono/500.css";
import "material-symbols/outlined.css";
import "@/styles/beranda.css";
import MotionEffects from "@/components/motion/MotionEffects";
import SmoothScroll from "@/components/motion/SmoothScroll";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  icons: {
    icon: [{ url: "/images/logo.png", type: "image/png" }],
    apple: [{ url: "/images/logo.png" }],
  },
};

export default function BerandaLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-light-surface text-light-on-surface font-body antialiased">
        <SmoothScroll />
        <MotionEffects />
        {children}
      </body>
    </html>
  );
}
