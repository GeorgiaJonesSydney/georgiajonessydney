import type { Metadata } from "next";
import { fontOptions } from "@/lib/fontOptions";
import { studio } from "@/lib/studio";

export const metadata: Metadata = {
  title: "Font options",
  robots: { index: false, follow: false },
};

export default function FontsPage() {
  return (
    <main className="about">
      <h1 className="visually-hidden">Font options</h1>
      <ol className="font-options">
        {fontOptions.map((option, i) => (
          <li key={option.id} data-font={option.id}>
            <p className="font-name">{studio.name}</p>
            <div className="font-sample">
              <p>
                {i + 1}. {option.typeface}
              </p>
              <p>{option.spirit}</p>
              <p>
                {studio.name} is a {studio.based} based photographer. {studio.clients.advertising.slice(0, 4).join(", ")}
              </p>
              <a href={`/?font=${option.id}`} className="text-link">
                See the website in this font
              </a>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
