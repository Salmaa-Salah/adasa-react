import { Link } from "react-router-dom";

function LegalPage({ type }) {
  const isTerms = type === "terms";
  return (
    <section className="about-page grid-backdrop legal-page">
      <span className="eyebrow">●　عدسة</span>
      <h1>{isTerms ? "شروط الاستخدام" : "سياسة الخصوصية"}</h1>
      <p>
        {isTerms
          ? "يُقدَّم محتوى هذه المدونة لأغراض تعليمية ومشاركة المعرفة في مجال التصوير الفوتوغرافي. نرجو احترام حقوق الكتّاب وأصحاب الصور عند مشاركة المحتوى."
          : "هذه نسخة تعليمية محلية من مدونة عدسة. لا تجمع هذه الصفحة بيانات شخصية ولا ترسل النماذج إلى خادم."}
      </p>
      <Link className="round-button" to="/">
        العودة إلى الرئيسية
      </Link>
    </section>
  );
}

export default LegalPage;
