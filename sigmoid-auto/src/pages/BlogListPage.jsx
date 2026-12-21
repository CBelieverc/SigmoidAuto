import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useBlogs } from '../api/hooks';
import { useI18n } from '../hooks/useI18n';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SEO from '../components/seo/SEO';
import './BlogListPage.css';

function SkeletonFeatured() {
  return (
    <div className="blog-list__featured glass-card blog-list__featured--skeleton">
      <div className="blog-list__featured-image-wrap skeleton skeleton--image" />
      <div className="blog-list__featured-body">
        <div className="skeleton skeleton--line skeleton--line-sm" style={{ width: '30%' }} />
        <div className="skeleton skeleton--title" style={{ marginTop: '1rem' }} />
        <div className="skeleton skeleton--line" style={{ marginTop: '0.75rem' }} />
        <div className="skeleton skeleton--line" style={{ width: '70%' }} />
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className="blog-list__card glass-card">
      <div className="skeleton skeleton--image blog-list__card-image-wrap" />
      <div className="blog-list__card-body">
        <div className="skeleton skeleton--line skeleton--line-sm" style={{ width: '40%' }} />
        <div className="skeleton skeleton--title" style={{ marginTop: '0.5rem' }} />
        <div className="skeleton skeleton--line" style={{ marginTop: '0.5rem' }} />
      </div>
    </div>
  );
}

export default function BlogListPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const { data: rawBlogs, loading } = useBlogs();
  const { ui, routePrefix, localizeBlogs } = useI18n();
  const blogs = localizeBlogs(rawBlogs);

  const [featured, ...rest] = blogs ?? [];

  return (
    <>
      <SEO
        title="Blog | Sigmoid Auto — Software Engineering & Practical AI Insights"
        description="Practical guides, engineering deep dives, and case studies on custom software, cloud architecture, and applied AI from Sigmoid Auto."
        path="/blog"
      />
      <Navbar />
      <main className="blog-list">
        <div className="blog-list__hero">
          <div className="grid-bg" aria-hidden="true" />
          <div className="glow-orb glow-orb-purple" style={{ width: 500, height: 500, top: -100, left: -100, opacity: 0.3 }} aria-hidden="true" />
          <div className="container blog-list__hero-inner">
            <span className="section-label">{ui.blog.label}</span>
            <h1 className="blog-list__hero-title">{ui.blog.allArticlesTitle}</h1>
            <p className="blog-list__hero-sub">{ui.blog.allArticlesSub}</p>
          </div>
        </div>

        <div className="container blog-list__content">
          {loading ? (
            <>
              <SkeletonFeatured />
              <div className="blog-list__grid">
                {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            </>
          ) : (
            <>
              {featured && (
                <Link to={`${routePrefix}/blog/${featured.slug}`} className="blog-list__featured glass-card">
                  <div className="blog-list__featured-image-wrap">
                    <img
                      src={featured.coverImage || featured.cardImage}
                      alt={featured.title}
                      className="blog-list__featured-image"
                      loading="eager"
                      referrerPolicy="no-referrer"
                      onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/og-image.png'; }}
                    />
                    <span className="tag blog-list__featured-tag">{featured.tag}</span>
                  </div>
                  <div className="blog-list__featured-body">
                    <div className="blog-list__featured-meta">
                      <span>{featured.date}</span><span>·</span><span>{featured.readTime}</span>
                    </div>
                    <h2 className="blog-list__featured-title">{featured.title}</h2>
                    <p className="blog-list__featured-excerpt">{featured.excerpt}</p>
                    <div className="blog-list__featured-author">
                      <div className="blog-list__avatar">{featured.author.avatar}</div>
                      <div>
                        <p className="blog-list__author-name">{featured.author.name}</p>
                        <p className="blog-list__author-role">{featured.author.role}</p>
                      </div>
                    </div>
                    <span className="blog-card__link">{ui.blog.readArticle} →</span>
                  </div>
                </Link>
              )}

              <div className="blog-list__grid">
                {rest.map((post) => (
                  <Link key={post.id} to={`${routePrefix}/blog/${post.slug}`} className="blog-list__card glass-card">
                    <div className="blog-list__card-image-wrap">
                      <img
                        src={post.cardImage}
                        alt={post.title}
                        className="blog-list__card-image"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/og-image.png'; }}
                      />
                      <span className="tag blog-list__card-tag">{post.tag}</span>
                    </div>
                    <div className="blog-list__card-body">
                      <div className="blog-list__card-meta">
                        <span>{post.date}</span><span>·</span><span>{post.readTime}</span>
                      </div>
                      <h3 className="blog-list__card-title">{post.title}</h3>
                      <p className="blog-list__card-excerpt">{post.excerpt}</p>
                      <div className="blog-list__card-author">
                        <div className="blog-list__avatar blog-list__avatar--sm">{post.author.avatar}</div>
                        <span className="blog-list__author-name">{post.author.name}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
