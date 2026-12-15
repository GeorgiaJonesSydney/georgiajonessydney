import type { Metadata } from "next";
import Link from "next/link";
import { studio } from "@/lib/studio";

export const metadata: Metadata = { title: `Page not found, ${studio.name}` };

export default function NotFound() {
  return (
    <main className="about">
      <h1 className="details-lead">This page does not exist.</h1>
      <p>
        <Link href="/gallery" className="text-link">
          See the gallery
        </Link>
      </p>
    </main>
  );
}
