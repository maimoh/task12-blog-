import { FaChevronLeft ,FaChevronRight } from "react-icons/fa";



export default function Pagination({ page, total, onChange }) {
  if (total <= 1) return null;
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  return (
    <nav className="mt-5 text-center">
      <ul className="pagination justify-content-center flex-row-reverse gap-2 mb-3">
        <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onChange(page - 1)} aria-label="السابق"><FaChevronRight size={20} /></button>
        </li>
        {pages.map((p) => (
          <li key={p} className={`page-item ${p === page ? 'active' : ''}`} aria-current={p === page ? 'page' : undefined}>
            <button className="page-link" onClick={() => onChange(p)}>{p}</button>
          </li>
        ))}
        <li className={`page-item ${page === total ? 'disabled' : ''}`}>
          <button className="page-link" onClick={() => onChange(page + 1)} aria-label="التالي"><FaChevronLeft size={20} /></button>
        </li>
      </ul>
      <p className="text-secondary mb-0">صفحة {page} من {total}</p>
    </nav>
  );
}
