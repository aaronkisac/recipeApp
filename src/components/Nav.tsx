"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/recipes", label: "Recipes" },
  { href: "/ingredients", label: "Ingredients" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-6 px-4">
        <span
          className="font-bold text-brand"
          style={{ fontSize: "var(--text-title)" }}
        >
          RecipeApp
        </span>
        <div className="flex gap-1">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "border-b-2 px-3 py-4 font-medium transition-colors",
                "hover:text-foreground",
                pathname.startsWith(href)
                  ? "border-brand text-foreground"
                  : "border-transparent text-muted-foreground"
              )}
              style={{ fontSize: "var(--text-label)" }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
