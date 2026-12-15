import { diary, readableDate } from "@/lib/diary";
import { studio } from "@/lib/studio";

export function Diary() {
  return (
    <main className="diary">
      <h1 className="visually-hidden">{studio.name}, diary</h1>

      {diary.length === 0 ? <p>Nothing here yet.</p> : null}

      {diary.map((post, postIndex) => (
        <article key={post.id} className="diary-post">
          {post.photos.map((photo, photoIndex) => (
            <img
              key={photo.id}
              src={photo.large}
              srcSet={photo.srcSet}
              sizes="(max-width: 700px) 92vw, 520px"
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              loading={postIndex === 0 && photoIndex === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          ))}
          {post.text ? <p className="diary-text">{post.text}</p> : null}
          <time dateTime={post.date}>{readableDate(post.date)}</time>
        </article>
      ))}
    </main>
  );
}
