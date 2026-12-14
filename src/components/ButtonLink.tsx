// src/components/ButtonLink.tsx
// Fungsi: tombol berbentuk tautan, dipakai di banyak halaman agar gaya tombol seragam.
// Props:
//   href    -> alamat tujuan
//   variant -> "primary" (isi hijau) atau "ghost" (hanya garis tepi)
import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  variant?: "primary" | "ghost";
  children: ReactNode;
};

export default function ButtonLink({ href, variant = "primary", children }: Props) {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors";
  const styles =
    variant === "primary"
      ? "bg-charcoal text-cream hover:bg-sage-dark"
      : "border border-taupe/40 text-charcoal hover:border-sage-dark hover:text-sage-dark";

  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
