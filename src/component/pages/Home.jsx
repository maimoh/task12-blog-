import React from "react";
import { Link } from "react-router";
import { FaNewspaper } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { FaFolderOpen } from "react-icons/fa";
import { FaPenNib } from "react-icons/fa";
import data from "../../data/data.json";
import Card from "./Card"

export default function Home() {
  const latest = [...data.posts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);
  return (
    <>
      <section className="hero w-75 mx-auto">
        <span className="pill">
          <i className="dot" />
          مرحباً بك في عدسة
        </span>
        <h1>اكتشف فن التصوير الفوتوغرافي</h1>
        <p>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
        <Link to="/us" className="btn btn-outline-light p-3 rounded-pill m-2">
          اعرف المزيد
        </Link>
        <Link to="/blog" className="btn btn-orange p-3 rounded-pill text-white">
          استكشف المزيد من المقالات
        </Link>
      </section>
      <section className="container state">
        <div className="row flex-row-reverse">
          <div className="col-md-3">
            <ul className="row g-3 justify-content-center list-unstyled mt-5 mb-0">
              <li className="col-6 col-md-auto">
                <div className="stat rounded-5 text-center px-3 py-3 text-orange">
                  <FaNewspaper size={30} strokeWidth={2.2} color="orange2" />
                  <h3 className="d-block fs-1 fw-bold lh-sm text-amber">+50</h3>
                  <span className="text-secondary">مقالات</span>
                </div>
              </li>
            </ul>
          </div>
          <div className="col-md-3">
            <ul className="row g-3 justify-content-center list-unstyled mt-5 mb-0">
              <li className="col-6 col-md-auto">
                <div className="stat rounded-5 text-center px-3 py-3 text-orange">
                  <FaUsers size={30} strokeWidth={2.2} />
                  <h3 className="d-block fs-1 fw-bold lh-sm text-amber">+10ألف</h3>
                  <span className="text-secondary">قارئ</span>
                </div>
              </li>
            </ul>
          </div>
          <div className="col-md-3">
            <ul className="row g-3 justify-content-center list-unstyled mt-5 mb-0">
              <li className="col-6 col-md-auto">
                <div className="stat rounded-5 text-center px-3 py-3 text-orange">
                  <FaFolderOpen size={30} strokeWidth={2.2} color="orange2" />
                  <h3 className="d-block fs-1 fw-bold lh-sm text-amber">4</h3>
                  <span className="text-secondary">تصنيفات</span>
                </div>
              </li>
            </ul>
          </div>
          <div className="col-md-3">
            <ul className="row g-3 justify-content-center list-unstyled mt-5 mb-0">
              <li className="col-6 col-md-auto">
                <div className="stat rounded-5 text-center px-3 py-3 text-orange">
                  <FaPenNib size={30} strokeWidth={2.2} color="orange2" />
                  <h3 className="d-block fs-1 fw-bold lh-sm text-amber">6</h3>
                  <span className="text-secondary">كاتب</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>
       <section className="container-fluid px-3 px-lg-5 py-5">
        <div className="row g-4">
          {latest.map((p) => (
            <div key={p.id} className="col-12 col-md-6 col-xl-4">
              <Card post={p} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
