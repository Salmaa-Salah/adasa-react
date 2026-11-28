import { Link } from "react-router-dom";
import { imageSource } from "../components/PostCard.jsx";

const values = [
  { icon: "◎", title: "الجودة أولاً", text: "محتوى مدروس ومكتوب بخبرة" },
  { icon: "ϟ", title: "تركيز عملي", text: "أمثلة واقعية يمكنك تطبيقها اليوم" },
  { icon: "♧", title: "المجتمع", text: "نتعلم مع آلاف المصورين" },
  { icon: "⟳", title: "دائماً محدث", text: "أحدث الاتجاهات وأفضل الممارسات" },
];

function About({ posts }) {
  const writers = [
    ...new Map(posts.map((post) => [post.author.name, post.author])).values(),
  ].slice(0, 6);

  return (
    <>
      <section className="about-mission grid-backdrop">
        <span className="eyebrow">●　من نحن</span>
        <h1>
          مهمتنا هي <em>العلم والإلهام</em>
        </h1>
        <p>
          مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين
          ونصائح عملية
          <br className="desktop-only" /> لتطوير مهاراتكم. نحن شغوفون بمشاركة
          المعرفة ومساعدة المصورين على تنمية مهاراتهم من
          <br className="desktop-only" /> خلال محتوى عالي الجودة.
        </p>
        <div className="about-stats">
          <div>
            <b>♣</b>
            <strong>2+ مليون</strong>
            <small>قارئ شهرياً</small>
          </div>
          <div>
            <b>▤</b>
            <strong>500+</strong>
            <small>مقالة منشورة</small>
          </div>
          <div>
            <b>✎</b>
            <strong>50+</strong>
            <small>كاتب خبير</small>
          </div>
          <div>
            <b>▣</b>
            <strong>15+</strong>
            <small>تصنيف</small>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="page-width">
          <div className="about-section-title">
            <h2>قيمنا</h2>
            <p>المبادئ التي توجه كل ما نقوم بإنشائه</p>
          </div>
          <div className="values-grid">
            {values.map((value) => (
              <article className="value-card" key={value.title}>
                <span>{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="team-section page-width">
        <div className="about-section-title team-heading">
          <span className="eyebrow">●　فريقنا</span>
          <h2>تعرف على كتابنا</h2>
          <p>
            فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع
            المجتمع.
          </p>
        </div>
        <div className="team-grid">
          {writers.map((writer) => (
            <article className="team-card" key={writer.name}>
              <div className="team-avatar">
                <img src={imageSource(writer.avatar)} alt={writer.name} />
                <span>✓</span>
              </div>
              <h3>{writer.name}</h3>
              <p>{writer.role}</p>
              <div className="team-socials">
                <a
                  href="https://linkedin.com"
                  aria-label={`لينكدإن ${writer.name}`}
                >
                  in
                </a>
                <a
                  href="https://github.com"
                  aria-label={`جيت هب ${writer.name}`}
                >
                  ◉
                </a>
                <a href="https://x.com" aria-label={`إكس ${writer.name}`}>
                  𝕏
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-contact">
        <h2>لديك أسئلة؟ دعنا نتحدث!</h2>
        <p>
          نحب أن نسمع منك. سواء كان لديك سؤال حول محتوى، أو تريد المساهمة، أو
          تريد فقط إلقاء
          <br className="desktop-only" /> التحية، لا تتردد في التواصل.
        </p>
        <div>
          <a className="contact-dark-button" href="mailto:hello@adasah.example">
            ✉　تواصل معنا
          </a>
          <Link className="contact-outline-button" to="/blog">
            تصفح المقالات
          </Link>
        </div>
      </section>
    </>
  );
}

export default About;
