import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-about">
          <div className="footer-brand">
            <span className="footer-mark">ع</span>
            <b>عدسة</b>
          </div>
          <p>
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
            ونصائح عملية لتطوير مهاراتكم.
          </p>
          <div className="social-links">
            <a href="https://youtube.com" aria-label="يوتيوب">
              ▶
            </a>
            <a href="https://linkedin.com" aria-label="لينكدإن">
              in
            </a>
            <a href="https://github.com" aria-label="جيت هب">
              ⌘
            </a>
            <a href="https://x.com" aria-label="إكس">
              𝕏
            </a>
          </div>
        </div>
        <div>
          <h3>استكشف</h3>
          <Link to="/">الرئيسية</Link>
          <Link to="/blog">المدونة</Link>
          <Link to="/about">من نحن</Link>
        </div>
        <div>
          <h3>التصنيفات</h3>
          <Link to="/blog">إضاءة</Link>
          <Link to="/blog">بورتريه</Link>
          <Link to="/blog">مناظر طبيعية</Link>
          <Link to="/blog">تقنيات</Link>
        </div>
        <div className="newsletter">
          <h3>ابقَ على اطلاع</h3>
          <p>اشترك للحصول على أحدث المقالات والتحديثات.</p>
          <form onSubmit={(event) => event.preventDefault()}>
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              aria-label="البريد الإلكتروني"
            />
            <button className="round-button">اشترك</button>
          </form>
        </div>
      </div>
      <div className="copyright">
        <span>
          © 2026 عدسة. صنع بكل <i>♥</i> جميع الحقوق محفوظة.
        </span>
        <span>
          <Link to="/terms">شروط الخدمة</Link>
          <Link to="/privacy">سياسة الخصوصية</Link>
        </span>
      </div>
    </footer>
  );
}

export default Footer;
