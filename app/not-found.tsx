import Link from "next/link";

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
