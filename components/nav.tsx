"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, type ComponentProps, type ReactNode } from "react";
import { resolveRoute, setDemoUser, useDemoUser } from "@/lib/demo-auth";

/** <Link> yang mengalihkan tamu ke halaman login bila perlu. */
export function GoLink({ href, ...props }: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  const router = useRouter();
  return (
    <Link
      {...props}
      href={href}
      onClick={(e) => {
        const target = resolveRoute(href);
        if (target === href) return;
        e.preventDefault();
        router.push(target);
      }}
    />
  );
}

/** Tombol yang pindah halaman. */
export function GoButton({ href, ...props }: ComponentProps<"button"> & { href: string }) {
  const router = useRouter();
  return <button type="button" {...props} onClick={() => router.push(resolveRoute(href))} />;
}

/** Tombol Login yang berubah jadi Logout setelah masuk. */
export function AuthButton({
  children = "Login",
  ...props
}: { children?: ReactNode } & ComponentProps<"button">) {
  const router = useRouter();
  const user = useDemoUser();
  return (
    <button
      type="button"
      {...props}
      onClick={() => {
        if (user) setDemoUser(null);
        router.push(user ? "/pilih-peran" : "/login");
      }}
    >
      {user ? "Logout" : children}
    </button>
  );
}

/** Dipasang di halaman tamu: membuka halaman ini berarti logout. */
export function ClearDemoUser() {
  useEffect(() => setDemoUser(null), []);
  return null;
}
