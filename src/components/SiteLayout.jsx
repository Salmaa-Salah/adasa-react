import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import Footer from "./Footer.jsx";

function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="عدسة - الرئيسية">
            <span className="brand-copy">
              <b>عدسة</b>
              <small>عالم التصوير الفوتوغرافي</small>
            </span>
            <img src="/images/logo-GdqARQRt.png" alt="شعار عدسة" />
          </Link>
          <nav
            className={`main-nav ${menuOpen ? "menu-open" : ""}`}
            aria-label="القائمة الرئيسية"
          >
            <NavLink to="/" end onClick={closeMenu}>
              الرئيسية
            </NavLink>
            <NavLink to="/blog" onClick={closeMenu}>
              المدونة
            </NavLink>
            <NavLink to="/about" onClick={closeMenu}>
              من نحن
            </NavLink>
          </nav>
          <div className="header-actions">
            <Link className="round-button" to="/blog">
              ابدأ القراءة
            </Link>
            <Link
              className="search-shortcut"
              to="/blog"
              aria-label="ابحث في المقالات"
            >
              ⌕
            </Link>
          </div>
          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="فتح القائمة"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default SiteLayout;
