

const Datet = (d) =>
  new Date(d).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });

export default function Card({ post, list }) {
  const href = `/blog/${post.slug}`;
  return (
    <div className={`card post-card h-100 rounded-5 overflow-hidden ${list ? 'flex-md-row' : ''}`}>
      <a href={href} className="post-card-img position-relative d-block">
        <img src={post.image} alt="" className="w-100 h-100 object-fit-cover" />
        <span className="badge rounded-pill text-bg-dark position-absolute top-0 start-0 m-3 px-3 py-2 fs-6">
          {post.category}
        </span>
      </a>

      <div className="card-body d-flex flex-column gap-3 p-4">
        <div className="d-flex align-items-center gap-2 text-secondary">
          <span className="d-inline-flex align-items-center gap-2"> {post.readTime}</span>
          <i className="dot" />
          <span>{Datet(post.date)}</span>
        </div>
        <h3 className="card-title h4 fw-bold text-white mb-0"><a href={href} className="text-reset text-decoration-none">{post.title}</a></h3>
        <p className="card-text text-secondary line-clamp-2 mb-0">{post.excerpt}</p>
        <div className="d-flex align-items-center gap-2 border-top pt-3 mt-auto">
          <img src={post.author.avatar} alt="" width="42" height="42" className="rounded-circle object-fit-cover" />
          <div >
            <p className="d-block text-white">{post.author.name}</p>
            <p className="text-secondary">{post.author.role}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
