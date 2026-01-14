// components/ui/Button.tsx
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Button({
  href,
  children,
  variant = "dark",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "dark" | "light";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-block px-8 py-3 text-sm uppercase tracking-wide transition",
        variant === "light"
          ? "bg-white text-neutral-900 hover:bg-neutral-100"
          : "bg-neutral-900 text-white hover:bg-neutral-800"
      )}
    >
      {children}
    </Link>
  );
}
