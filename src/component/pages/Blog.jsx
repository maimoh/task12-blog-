import React from 'react'
import { useEffect, useMemo, useRef, useState } from 'react';
import data from '../../data/data.json';
import { FaNewspaper } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { LuLayoutGrid } from "react-icons/lu";
import { CiCircleList } from "react-icons/ci";
import Card from "./Card";
import Pagination from "./Pagination"




const PER_PAGE = 6;
const ALL = 'جميع المقالات';
export default function Blog() {
  const { posts, categories, siteInfo } = data;
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState('');
  const [view, setView] = useState('grid');
  const searchRef = useRef(null);
  const listRef = useRef(null);
  const [page, setPage] = useState(1);

   const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(
      (p) =>
        (category === ALL || p.category === category) &&
        (!q || `${p.title} ${p.excerpt} ${p.tags.join(' ')}`.toLowerCase().includes(q))
    );
  }, [posts, category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  useEffect(() => setPage(1), [category, query]);

  const goTo = (p) => {
    setPage(p);
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  return (
    <>
      <section className="hero text-center px-3 py-5">
        <div className="container py-4">
          <span className="pill d-inline-flex align-items-center gap-2 rounded-pill px-3 py-2">
            <i className="dot" /><FaNewspaper size={18} /> مدونتنا
          </span>
          <h1 className="hero-title fw-black mt-4 mb-3">استكشف مقالاتنا</h1>
          <p className="fs-4 text-secondary mb-0">اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
          
        </div>
      </section>
      <div className="toolbar container-fluid px-3 px-lg-5 py-4 d-flex align-items-center justify-content-between gap-3">
        <div className="d-flex flex-wrap gap-2 flex-row-reverse">
          {[ALL, ...categories.map((c) => c.name)].map((name) => (
            <button
              key={name}
              role="tab"
              aria-selected={category === name}
              className={`btn chip rounded-4 px-2 py-2 ${category === name ? 'active' : ''}`}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="input-group input-group-lg search-box">
          <span className="input-group-text"><CiSearch size={22} /></span>
          <input
            ref={searchRef}
            className="form-control"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في المقالات..."
          />
        </div>
      </div>
      <main className="container-fluid px-3 px-lg-5 py-5" ref={listRef}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <p className="text-secondary fs-5 mb-0">عرض <p className="text-white">{filtered.length}</p> مقالات</p>
          <div className="btn-group view-toggle p-1 rounded-4 border" role="group" >
            <button className={`btn ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')} ><LuLayoutGrid  size={22} /></button>
            <button className={`btn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')} ><CiCircleList size={22} /></button>
          </div>
        </div>

        {visible.length ? (
          <div className="row g-4">
            {visible.map((p) => (
              <div key={p.id} className={view === 'list' ? 'col-12' : 'col-12 col-md-6 col-xl-4'}>
                <Card post={p} list={view === 'list'} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-secondary fs-5 py-5">لا توجد مقالات مطابقة. جرّب كلمات بحث أخرى أو اختر تصنيفًا آخر.</p>
        )}

        <Pagination page={page} total={totalPages} onChange={goTo} />
      </main>
    </>
  )
}
