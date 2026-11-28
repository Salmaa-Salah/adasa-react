import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="not-found page-width">
      <span>404</span>
      <h1>هذه الصفحة غير موجودة</h1>
      <p>يبدو أن الرابط الذي تبحث عنه غير متاح.</p>
      <Link className="round-button" to="/">
        العودة إلى الرئيسية
      </Link>
    </section>
  );
}

export default NotFound;
