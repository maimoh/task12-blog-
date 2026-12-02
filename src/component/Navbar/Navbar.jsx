import { IoMdSearch } from "react-icons/io";
import { Link , NavLink } from "react-router";
import Logo from '../Logo/Logo';

const links = [
    { label: 'من نحن', href: '/us' },
    { label: 'المدونة', href: '/blog'},
  { label: 'الرئيسية', href: '/home' ,active: true},
  
  
];

export default function Navbar({ site, onSearch }) {
  return (
    <header className="header d-flex flex-row-reverse align-items-center justify-content-between gap-2 px-2 py-4 z-3">
      <Logo name={site.name} tagline={site.tagline} />
            <nav className="nav" aria-label="التنقل الرئيسي">
        {links.map((l) => (
          <NavLink
            key={l.href}
            to={l.href}
            className={({ isActive }) => (isActive ? "is-active" : "")}
          >
            {l.label}
          </NavLink>
        ))}
      </nav>
      <div className="header-actions">
        <button className="btn" aria-label="بحث" onClick={onSearch}><IoMdSearch color="white" /></button>
        <Link to="/blog" className="btn btn-orange p-3 rounded-pill text-white">ابدأ القراءة</Link>
      </div>
    </header>
  );
}
