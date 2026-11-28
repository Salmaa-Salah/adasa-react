import { Link } from "react-router-dom";

const localPhotos = [
  "photo-1452587925148-ce544e77e70d",
  "photo-1463453091185-61582044d556",
  "photo-1472099645785-5658abf4ff4e",
  "photo-1500648767791-00dcc994a43e",
  "photo-1500835556837-99ac94a94552",
  "photo-1506794778202-cad84cf45f1d",
  "photo-1506905925346-21bda4d32df4",
  "photo-1507003211169-0a1dd7228f2d",
  "photo-1512941937669-90a1b58e7e9c",
  "photo-1516035069371-29a1b244cc32",
  "photo-1560250097-0b93528c311a",
];

export function imageSource(url) {
  if (!url) return "";
  const match = url.match(/photo-[^/?]+/);
  return match && localPhotos.includes(match[0])
    ? `/images/${match[0]}.jfif`
    : url;
}

export function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("ar-EG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function PostCard({ post, view = "grid" }) {
  return (
    <article className={`post-card ${view === "list" ? "list-card" : ""}`}>
      <Link className="card-image" to={`/blog/${post.slug}`}>
        <img src={imageSource(post.image)} alt={post.title} loading="lazy" />
        <span className="category-tag">{post.category}</span>
      </Link>
      <div className="card-content">
        <div className="post-meta">
          <span>◷ {post.readTime}</span>
          <span>•</span>
          <time>{formatDate(post.date)}</time>
        </div>
        <Link className="card-title" to={`/blog/${post.slug}`}>
          <h3>{post.title}</h3>
        </Link>
        <p className="card-excerpt">{post.excerpt}</p>
        <div className="card-bottom">
          <div className="author-info">
            <img src={imageSource(post.author.avatar)} alt="" loading="lazy" />
            <span>
              <b>{post.author.name}</b>
              <small>{post.author.role}</small>
            </span>
          </div>
          <Link
            className="arrow-link"
            to={`/blog/${post.slug}`}
            aria-label={`اقرأ ${post.title}`}
          >
            ‹
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PostCard;
