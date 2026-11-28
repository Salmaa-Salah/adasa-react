import { Link } from "react-router-dom";
import PostCard, { imageSource } from "../components/PostCard.jsx";

const categories = [
  { name: "إضاءة", icon: "☼" },
  { name: "بورتريه", icon: "♟" },
  { name: "مناظر طبيعية", icon: "▲" },
  { name: "تقنيات", icon: "☷" },
  { name: "معدات", icon: "⚙" },
];

function Home({ posts, setCategory }) {
  const featured = posts.find((post) => post.featured) || posts[0];
  const latest = posts.slice(1, 4);

  return (
    <>
      <section className="home-hero grid-backdrop">
        <div className="hero-badge">
          <span>●</span> مرحباً بك في عدسة
        </div>
        <h1>
          اكتشف <em>فن</em>
          <br />
          التصوير الفوتوغرافي
        </h1>
        <p>
          انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في
          <br className="desktop-only" /> التصوير.
        </p>
        <div className="hero-buttons">
          <Link className="round-button" to="/blog">
            استكشف المقالات <span>←</span>
          </Link>
          <Link className="outline-button" to="/about">
            اعرف المزيد <span>ⓘ</span>
          </Link>
        </div>
        <div className="stats-row">
          <div>
            <b>▤</b>
            <strong>50+</strong>
            <small>مقالة</small>
          </div>
          <div>
            <b>♣</b>
            <strong>10+ آلاف</strong>
            <small>قارئ</small>
          </div>
          <div>
            <b>▰</b>
            <strong>4</strong>
            <small>تصنيفات</small>
          </div>
          <div>
            <b>✎</b>
            <strong>6</strong>
            <small>دروس عملية</small>
          </div>
        </div>
      </section>

      <section className="categories-section page-width">
        <div className="category-section-heading">
          <span className="eyebrow">●　التصنيفات</span>
          <h2>استكشف حسب الموضوع</h2>
          <p>اعثر على محتوى مصمم حسب اهتماماتك</p>
        </div>
        <div className="home-category-grid">
          {categories.map((category) => {
            const count = posts.filter(
              (post) => post.category === category.name,
            ).length;
            return (
              <Link
                className="home-category-card"
                key={category.name}
                to="/blog"
                onClick={() => setCategory(category.name)}
              >
                <span className="home-category-icon">{category.icon}</span>
                <h3>{category.name}</h3>
                <small>{count} مقالات</small>
              </Link>
            );
          })}
        </div>
      </section>

      {featured && (
        <section className="featured-section page-width">
          <div className="section-heading">
            <div>
              <span className="eyebrow">●　مميز</span>
              <h2>مقالات مختارة</h2>
              <p>محتوى منتقى، لبدء رحلة تعلمك</p>
            </div>
            <Link className="round-button small-button" to="/blog">
              عرض الكل　‹
            </Link>
          </div>
          <article className="featured-card">
            <Link className="featured-image" to={`/blog/${featured.slug}`}>
              <img src={imageSource(featured.image)} alt={featured.title} />
              <span className="featured-chip">★ مميز</span>
            </Link>
            <div className="featured-copy">
              <div className="post-meta">
                <span className="category-tag static-tag">
                  {featured.category}
                </span>
                <span>◷ {featured.readTime}</span>
              </div>
              <Link to={`/blog/${featured.slug}`}>
                <h3>{featured.title}</h3>
              </Link>
              <p>{featured.excerpt}</p>
              <div className="featured-bottom">
                <div className="author-info">
                  <img src={imageSource(featured.author.avatar)} alt="" />
                  <span>
                    <b>{featured.author.name}</b>
                    <small>{featured.date}</small>
                  </span>
                </div>
                <Link className="read-link" to={`/blog/${featured.slug}`}>
                  اقرأ المقال <span>←</span>
                </Link>
              </div>
            </div>
          </article>
        </section>
      )}

      <section className="latest-section page-width">
        <div className="section-heading">
          <div>
            <span className="eyebrow">●　تعرّف على المزيد</span>
            <h2>أحدث المقالات</h2>
            <p>أفكار ونصائح تساعدك خلف الكاميرا</p>
          </div>
          <Link className="text-link" to="/blog">
            جميع المقالات ←
          </Link>
        </div>
        <div className="post-grid">
          {latest.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Home;
