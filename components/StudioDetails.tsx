import { CopyEmail } from "@/components/CopyEmail";
import { studio } from "@/lib/studio";

export function StudioDetails() {
  return (
    <section className="details">
      <h1 className="details-lead">{studio.intro}</h1>

      <dl className="details-list">
        {studio.advertising.length > 0 ? (
          <div>
            <dt>Advertising</dt>
            <dd>{studio.advertising.join(", ")}</dd>
          </div>
        ) : null}
        {studio.editorial.length > 0 ? (
          <div>
            <dt>Editorial</dt>
            <dd>{studio.editorial.join(", ")}</dd>
          </div>
        ) : null}
        <div>
          <dt>Contact</dt>
          <dd className="details-contact">
            <a href={`mailto:${studio.email}`}>{studio.email}</a>
            <CopyEmail email={studio.email} />
          </dd>
        </div>
        {studio.instagram ? (
          <div>
            <dt>Instagram</dt>
            <dd>
              <a href={`https://www.instagram.com/${studio.instagram}/`} target="_blank" rel="noopener noreferrer">
                @{studio.instagram}
              </a>
            </dd>
          </div>
        ) : null}
      </dl>
    </section>
  );
}
