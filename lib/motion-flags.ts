const NO_ANIMATION_PATHS = ["/login", "/verifikasi-otp", "/buat-password"];

/** Halaman autentikasi tanpa animasi masuk/hover maupun smooth scroll. */
export const isMotionDisabled = (pathname: string | null) =>
  Boolean(pathname && NO_ANIMATION_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`)));
