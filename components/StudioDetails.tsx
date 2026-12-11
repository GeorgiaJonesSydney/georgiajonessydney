import { CopyEmail } from "@/components/CopyEmail";
import { studio } from "@/lib/studio";

export function StudioDetails() {
  return (
    <section className="details">
      <h1 className="details-lead">
        {studio.name} is a {studio.based} based photographer.
      </h1>

      <dl className="details-list">
        <div>
          <dt>Advertising</dt>
          <dd>{studio.clients.advertising.join(", ")}</dd>
        </div>
        <div>
          <dt>Editorial</dt>
          <dd>{studio.clients.editorial.join(", ")}</dd>
        </div>
        <div>
          <dt>Contact</dt>
          <dd className="details-contact">
            <a href={`mailto:${studio.email}`}>{studio.email}</a>
            <CopyEmail email={studio.email} />
          </dd>
        </div>
        <div>
          <dt>Instagram</dt>
          <dd>
            <a href={studio.instagram.url} target="_blank" rel="noopener noreferrer">
              {studio.instagram.handle}
            </a>
          </dd>
        </div>
      </dl>
    </section>
  );
}
