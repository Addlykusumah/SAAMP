import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/800.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "material-symbols/outlined.css";
import "@/styles/portal.css";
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

export default function PortalLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className="light">
      <body className="antialiased">
        <SmoothScroll />
        <MotionEffects />
        {children}
      </body>
    </html>
  );
}
