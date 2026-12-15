import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "material-symbols/outlined.css";
import "@/styles/admin.css";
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

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-[#f7f9fb] font-sans text-slate-900 antialiased">
        <SmoothScroll />
        <MotionEffects />
        {children}
      </body>
    </html>
  );
}
