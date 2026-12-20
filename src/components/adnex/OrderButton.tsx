import { Link } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";

export function OrderButton({ product, category }: { product: string; category?: string | null }) {
  const { user } = useAuth();
  const next = typeof window !== "undefined" ? window.location.pathname : "/inventory";
  const href = `/account?next=${encodeURIComponent(next)}&product=${encodeURIComponent(product)}${category ? `&category=${encodeURIComponent(category)}` : ""}`;
  return (
    <Link
      to={href}
      className="mt-3 inline-flex w-full items-center justify-center rounded-sm border border-primary px-4 py-3 font-display text-xs uppercase tracking-[0.18em] text-primary hover:bg-primary hover:text-primary-foreground"
    >
      {user ? "Order / Request Quote" : "Sign in to Order / Request Quote"}
    </Link>
  );
}
