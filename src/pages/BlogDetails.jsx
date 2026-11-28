import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { formatDate, imageSource } from "../components/PostCard.jsx";

function BlogDetails({ posts }) {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);
  const otherPosts = posts.filter((item) => item.slug !== slug).slice(0, 3);
  const paragraphs =
    post?.content
      .split(/\n\n+/)
      .map((part) => part.trim())
      .filter(Boolean) || [];
  const headings = paragraphs
    .filter((part) => part.startsWith("## "))
    .map((part) => part.replace(/^## /, ""));

  useEffect(() => {
    window.scrollTo(0, 0);
    if (post) document.title = `${post.title} | عدسة`;
    return () => {
      document.title = "عدسة | عالم التصوير الفوتوغرافي";
    };
  }, [post]);

  if (!posts.length) return <div className="loading">جاري تحميل المقال...</div>;
  if (!post)
    return (
      <div className="not-found page-width">
        <span>404</span>
        <h1>المقال غير موجود</h1>
        <Link className="round-button" to="/blog">
          العودة إلى المدونة
        </Link>
      </div>
    );

  return (
    <>
      <section
        className="detail-hero"
        style={{ "--detail-image": `url("${imageSource(post.image)}")` }}
      >
        <div className="detail-hero-inner page-width">
          <div className="breadcrumbs">
            <Link to="/">⌂</Link>
            <span>‹</span>
            <Link to="/blog">المدونة</Link>
            <span>‹</span>
            <b>{post.category}</b>
          </div>
          <div className="detail-meta">
            <span className="round-button small-button">{post.category}</span>
            <span>▢　{formatDate(post.date)}</span>
            <span>◷　{post.readTime}</span>
          </div>
          <h1>{post.title}</h1>
          <div className="detail-author">
            <img src={imageSource(post.author.avatar)} alt="" />
            <span>
              <b>{post.author.name}</b>
              <small>{post.author.role}</small>
            </span>
          </div>
        </div>
      </section>
      <section className="article-layout page-width">
        <aside className="article-sidebar">
          <div className="toc-box">
            <h2>
              <span>☷</span> محتويات المقال
            </h2>
            <ol>
              {headings.map((heading, index) => (
                <li key={heading}>
                  <a href={`#section-${index}`}>
                    {heading}
                    <i>{index + 1}</i>
                  </a>
                </li>
              ))}
            </ol>
          </div>
          <div className="article-facts">
            <div>
              <b>◷</b>
              <strong>{post.readTime}</strong>
              <small>وقت القراءة</small>
            </div>
            <div>
              <b>▢</b>
              <strong>{formatDate(post.date)}</strong>
              <small>تاريخ النشر</small>
            </div>
          </div>
          <div className="sidebar-cta">
            <span>✉</span>
            <h3>لا تفوّت جديدنا</h3>
            <p>اشترك للحصول على أحدث المقالات</p>
            <Link to="/blog" className="round-button">
              تصفح المزيد
            </Link>
          </div>
        </aside>
        <article className="article-body">
          <blockquote>{post.excerpt}</blockquote>
          {paragraphs.map((part, index) => {
            if (part.startsWith("## ")) {
              const heading = part.replace(/^## /, "");
              const headingIndex = headings.indexOf(heading);
              return (
                <h2 id={`section-${headingIndex}`} key={index}>
                  <span>▣</span>
                  {heading}
                </h2>
              );
            }
            return <p key={index}>{part}</p>;
          })}
          <section className="tags-box">
            <h3>الوسوم</h3>
            <div>
              {post.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
          </section>
          <section className="share-box">
            <b>شارك المقال</b>
            <div>
              <button
                aria-label="نسخ الرابط"
                onClick={() =>
                  navigator.clipboard?.writeText(window.location.href)
                }
              >
                ↗
              </button>
              <a href="https://wa.me/" aria-label="واتساب">
                ◉
              </a>
              <a href="https://linkedin.com" aria-label="لينكدإن">
                in
              </a>
              <a href="https://x.com" aria-label="إكس">
                𝕏
              </a>
            </div>
          </section>
          <section className="author-box">
            <img src={imageSource(post.author.avatar)} alt="" />
            <div>
              <small>كاتب المقال</small>
              <h3>{post.author.name}</h3>
              <span>{post.author.role}</span>
              <p>
                مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير
                الفوتوغرافي.
              </p>
            </div>
          </section>
        </article>
      </section>
      <section className="related-section page-width">
        <div className="section-heading">
          <div>
            <h2>
              <span className="related-icon">▧</span> مقالات قد تعجبك
            </h2>
            <p>اكتشف المزيد من المحتوى المميز</p>
          </div>
          <Link className="text-link" to="/blog">
            عرض الكل　←
          </Link>
        </div>
        <div className="related-grid">
          {otherPosts.map((item) => (
            <Link
              className="related-card"
              key={item.id}
              to={`/blog/${item.slug}`}
            >
              <div className="related-image">
                <img
                  src={imageSource(item.image)}
                  alt={item.title}
                  loading="lazy"
                />
                <span>{item.category}</span>
              </div>
              <div className="related-copy">
                <h3>{item.title}</h3>
                <div>
                  <span className="related-author">
                    <img src={imageSource(item.author.avatar)} alt="" />
                    {item.author.name}
                  </span>
                  <small>{item.readTime}</small>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export default BlogDetails;
