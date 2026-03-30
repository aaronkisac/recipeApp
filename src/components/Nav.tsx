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
          className="font-bold tracking-tight text-brand"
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
                "rounded-md px-3 py-1.5 font-medium transition-colors",
                "hover:bg-accent hover:text-accent-foreground",
                pathname.startsWith(href)
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground"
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
