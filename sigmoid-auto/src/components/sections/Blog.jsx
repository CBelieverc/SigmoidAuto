import { Link } from 'react-router-dom';
import { useStaggerAnimation } from '../../hooks/useScrollAnimation';
import { useBlogs } from '../../api/hooks';
import { useI18n } from '../../hooks/useI18n';
import './Blog.css';

export default function Blog() {
  const containerRef = useStaggerAnimation(0.1);
  const { data: rawBlogs, loading, error } = useBlogs();
  const { ui, routePrefix, localizeBlogs } = useI18n();
  const blogs = localizeBlogs(rawBlogs);
  const featured = (blogs ?? []).slice(0, 3);

  if (!loading && (error || !blogs || blogs.length === 0)) return null;

  return (
    <section id="blog" className="section blog">
      <div className="glow-orb glow-orb-purple blog__orb" aria-hidden="true" />
      <div className="container">
        <div className="blog__header">
          <div className="section-label">{ui.blog.label}</div>
          <h2 className="section-title">
            {ui.blog.titlePrefix} <span className="gradient-text">{ui.blog.titleHighlight}</span>
          </h2>
          <p className="section-subtitle">{ui.blog.subtitle}</p>
        </div>

        <div ref={containerRef} className="blog__grid">
          {loading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="blog-card glass-card blog-card--skeleton">
                  <div className="skeleton skeleton--image" />
                  <div className="blog-card__body">
                    <div className="skeleton skeleton--line skeleton--line-sm" />
                    <div className="skeleton skeleton--title" />
                    <div className="skeleton skeleton--line" />
                  </div>
                </div>
              ))
            : featured.map((post, i) => (
                <article key={post.id} className={`blog-card glass-card fade-up stagger-${i + 1}`}>
                  <div className="blog-card__image-wrap">
                    <img
                      src={post.cardImage}
                      alt={post.title}
                      className="blog-card__image"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/og-image.png'; }}
                    />
                    <span className="blog-card__tag tag">{post.tag}</span>
                  </div>
                  <div className="blog-card__body">
                    <div className="blog-card__meta">
                      <span className="blog-card__date">{post.date}</span>
                      <span className="blog-card__dot" aria-hidden="true">·</span>
                      <span className="blog-card__read">{post.readTime}</span>
                    </div>
                    <h3 className="blog-card__title">{post.title}</h3>
                    <p className="blog-card__excerpt">{post.excerpt}</p>
                    <Link
                      to={`${routePrefix}/blog/${post.slug}`}
                      className="blog-card__link"
                      aria-label={`${ui.blog.readArticle}: ${post.title}`}
                    >
                      {ui.blog.readArticle} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              ))}
        </div>

        <div className="blog__cta fade-up">
          <Link to={`${routePrefix}/blog`} className="btn btn-outline">{ui.blog.viewAll}</Link>
        </div>
      </div>
    </section>
  );
}
