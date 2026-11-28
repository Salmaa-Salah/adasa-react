import { useEffect, useState } from "react";
import PostCard from "../components/PostCard.jsx";

const PAGE_SIZE = 6;

function Blog({
  posts,
  search,
  setSearch,
  category,
  setCategory,
  view,
  setView,
}) {
  const [page, setPage] = useState(1);
  const categoryOrder = [
    "الكل",
    "إضاءة",
    "بورتريه",
    "مناظر طبيعية",
    "تقنيات",
    "معدات",
  ];
  const categories = categoryOrder.filter(
    (item) => item === "الكل" || posts.some((post) => post.category === item),
  );
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = category === "الكل" || post.category === category;
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      `${post.title} ${post.excerpt} ${post.category}`
        .toLowerCase()
        .includes(query);
    return matchesCategory && matchesSearch;
  });
  const pageCount = Math.max(1, Math.ceil(filteredPosts.length / PAGE_SIZE));
  const visiblePosts = filteredPosts.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  useEffect(() => setPage(1), [search, category]);

  return (
    <>
      <section className="page-hero grid-backdrop">
        <span className="eyebrow">●　▣　مدونتنا</span>
        <h1>
          استكشف <em>مقالاتنا</em>
        </h1>
        <p>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
      </section>
      <section className="filter-bar">
        <div className="page-width filter-inner">
          <div className="category-buttons" aria-label="تصفية حسب التصنيف">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "active" : ""}
                onClick={() => setCategory(item)}
              >
                {item === "الكل" ? "جميع المقالات" : item}
              </button>
            ))}
          </div>
          <label className="search-box">
            <span>⌕</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="ابحث في المقالات..."
              aria-label="ابحث في المقالات"
            />
          </label>
        </div>
      </section>
      <section className="listing-section page-width">
        <div className="listing-toolbar">
          <div className="view-switch" aria-label="طريقة العرض">
            <button
              className={view === "grid" ? "selected" : ""}
              onClick={() => setView("grid")}
              aria-label="عرض شبكي"
            >
              ▦
            </button>
            <button
              className={view === "list" ? "selected" : ""}
              onClick={() => setView("list")}
              aria-label="عرض قائمة"
            >
              ☰
            </button>
          </div>
          <p>
            عرض <b>{filteredPosts.length}</b> مقالات
          </p>
        </div>
        {visiblePosts.length ? (
          <div className={view === "grid" ? "post-grid" : "post-list"}>
            {visiblePosts.map((post) => (
              <PostCard key={post.id} post={post} view={view} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span>⌕</span>
            <h2>لم نعثر على مقالات</h2>
            <p>جرّب البحث بكلمات أخرى أو اختر تصنيفاً مختلفاً.</p>
            <button
              className="outline-button"
              onClick={() => {
                setSearch("");
                setCategory("الكل");
              }}
            >
              إظهار جميع المقالات
            </button>
          </div>
        )}
        {filteredPosts.length > PAGE_SIZE && (
          <nav className="pagination" aria-label="صفحات المقالات">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
            >
              ›
            </button>
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                key={index}
                className={page === index + 1 ? "current" : ""}
                onClick={() => setPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}
            <button
              onClick={() => setPage(Math.min(pageCount, page + 1))}
              disabled={page === pageCount}
            >
              ‹
            </button>
            <small>
              صفحة {page} من {pageCount}
            </small>
          </nav>
        )}
      </section>
    </>
  );
}

export default Blog;
