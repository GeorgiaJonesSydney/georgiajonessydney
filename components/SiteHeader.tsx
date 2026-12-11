"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { studio } from "@/lib/studio";

const links = [
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <Link href="/" className="site-name" aria-label={`${studio.name}, home`}>
        <img src="/images/brand/georgia.svg" alt="" width={1885} height={500} />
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
