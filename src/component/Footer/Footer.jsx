import { useState } from "react";
import { BsTwitterX } from "react-icons/bs";
import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
export default function Footer({ site, categories }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
  };

  return (
    <footer className="container">
      <div className="row flex-row-reverse g-5">
        <div className="col-md-3">
          <a href="/" className="logo">
            <p>{site.name}</p>
            <span>ع</span>
          </a>
          <p>{site.description}</p>
          <div className="social d-flex gap-2">
            <a href="https://x.com" target="_blank">
              <BsTwitterX />
            </a>

            <a href="https://github.com" target="_blank">
              <FaGithub />
            </a>

            <a href="https://linkedin.com" target="_blank">
              <FaLinkedin />
            </a>

            <a href="https://youtube.com" target="_blank">
              <FaYoutube />
            </a>
          </div>
        </div>

        <div className="col-md-3">
          <h4 className="title">استكشف</h4>
          <ul className="links">
            <li>
              <a href="/">الرئيسية</a>
            </li>
            <li>
              <a href="/blog">المدونة</a>
            </li>
            <li>
              <a href="/about">من نحن</a>
            </li>
          </ul>
        </div>

        <div className="col-md-3">
          <h4 className="title">التصنيفات</h4>
          <ul className="links">
            {categories.map((c) => (
              <li key={c.name}>
                <a href={`/blog?category=${encodeURIComponent(c.name)}`}>
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className="newsletter col-md-3" onSubmit={submit}>
          <h4 className="title">ابقَ على اطلاع</h4>
          <p>اشترك للحصول على أحدث المقالات والتحديثات.</p>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setDone(false);
            }}
            placeholder="أدخل بريدك الإلكتروني"
            aria-label="البريد الإلكتروني"
            required
          />
          <button className="btn btn-orange w-100 rounded-pill p-3">اشترك</button>
        </form>
      </div>
    </footer>
  );
}
