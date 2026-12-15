"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { studio } from "@/lib/studio";

const links = [
  { href: "/gallery", label: "Gallery" },
  { href: "/diary", label: "Diary" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <Link href="/" className="site-name">
        {studio.name}
      </Link>
      <nav aria-label="Main" className="site-nav">
        {links.map((link) => (
          <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
