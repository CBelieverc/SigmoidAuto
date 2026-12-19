import { useParams, Link, Navigate } from 'react-router-dom';
import { useEffect, useMemo } from 'react';
import { useBlog, useBlogs } from '../api/hooks';
import { useI18n } from '../hooks/useI18n';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SEO from '../components/seo/SEO';
import './BlogPostPage.css';

function renderFormattedText(text) {
  const parts = String(text).split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function renderContent(blocks) {
  return blocks.map((block, i) => {
    switch (block.type) {
      case 'intro':
        return <p key={i} className="blog-post__intro">{block.text}</p>;
      case 'heading':
        return <h2 key={i} className="blog-post__heading">{block.text}</h2>;
      case 'text':
        return (
          <p key={i} className="blog-post__text">
            {renderFormattedText(block.text)}
          </p>
        );
      case 'image':
        return (
          <figure key={i} className="blog-post__figure">
            <img src={block.src} alt={block.caption} className="blog-post__figure-img" loading="lazy" />
            <figcaption className="blog-post__figure-caption">{block.caption}</figcaption>
          </figure>
        );
      default:
        return null;
    }
  });
}

function PostSkeleton() {
  return (
    <main className="blog-post">
      <div className="blog-post__cover blog-post__cover--skeleton">
        <div className="skeleton" style={{ width: '100%', height: '100%' }} />
      </div>
      <div className="container blog-post__layout">
        <article className="blog-post__article">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton skeleton--line" style={{ width: i % 3 === 0 ? '60%' : '100%', marginBottom: '1rem' }} />
          ))}
        </article>
        <aside className="blog-post__sidebar">
          <div className="glass-card blog-post__sidebar-card">
            <div className="skeleton skeleton--avatar" style={{ margin: '0 auto 1rem' }} />
            <div className="skeleton skeleton--line" />
          </div>
        </aside>
      </div>
    </main>
  );
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const { data: post, loading, error } = useBlog(slug);
  const { data: allBlogs } = useBlogs();
  const { ui, routePrefix } = useI18n();

  useEffect(() => { window.scrollTo(0, 0); }, [slug]);

  const articleJsonLd = useMemo(() => {
    if (!post) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      image: post.coverImage,
      datePublished: post.date,
      author: {
        '@type': 'Person',
        name: post.author.name,
        jobTitle: post.author.role,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Sigmoid Auto',
        logo: {
          '@type': 'ImageObject',
          url: 'https://sigmoidauto.com/apple-touch-icon.png',
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://sigmoidauto.com/blog/${post.slug}`,
      },
    };
  }, [post]);

  if (loading) return <><Navbar /><PostSkeleton /><Footer /></>;
  if (error || !post) return <Navigate to={`${routePrefix}/blog`} replace />;

  const related = (allBlogs ?? []).filter((b) => b.slug !== slug).slice(0, 3);

  return (
    <>
      <SEO
        title={`${post.title} | Sigmoid Auto`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        type="article"
        image={post.coverImage}
        jsonLd={articleJsonLd}
      />
      <Navbar />
      <main className="blog-post">
        <div className="blog-post__cover">
          <img src={post.coverImage} alt={post.title} className="blog-post__cover-img" />
          <div className="blog-post__cover-overlay" aria-hidden="true" />
          <div className="container blog-post__cover-content">
            <Link to={`${routePrefix}/blog`} className="blog-post__back">{ui.blog.backToAll}</Link>
            <span className="tag">{post.tag}</span>
            <h1 className="blog-post__title">{post.title}</h1>
            <div className="blog-post__cover-meta">
              <div className="blog-post__author">
                <div className="blog-post__avatar" aria-hidden="true">{post.author.avatar}</div>
                <div>
                  <p className="blog-post__author-name">{post.author.name}</p>
                  <p className="blog-post__author-role">{post.author.role}</p>
                </div>
              </div>
              <div className="blog-post__meta-right">
                <span>{post.date}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container blog-post__layout">
          <article className="blog-post__article">
            {renderContent(post.content)}
          </article>

          <aside className="blog-post__sidebar">
            <div className="blog-post__sidebar-card glass-card">
              <h3 className="blog-post__sidebar-title">About the Author</h3>
              <div className="blog-post__sidebar-author">
                <div className="blog-post__avatar blog-post__avatar--lg" aria-hidden="true">{post.author.avatar}</div>
                <div>
                  <p className="blog-post__author-name">{post.author.name}</p>
                  <p className="blog-post__author-role">{post.author.role}</p>
                </div>
              </div>
            </div>

            <div className="blog-post__sidebar-card glass-card">
              <h3 className="blog-post__sidebar-title">{ui.hero.startProject}</h3>
              <p className="blog-post__sidebar-text">{ui.hero.metaResponse}</p>
              <Link
                to={`${routePrefix || '/'}#contact`}
                className="btn btn-primary blog-post__sidebar-btn"
                onClick={() => { setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 100); }}
              >
                {ui.nav.getStarted}
              </Link>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="container blog-post__related">
            <h2 className="blog-post__related-title">More Articles</h2>
            <div className="blog-post__related-grid">
              {related.map((rp) => (
                <Link key={rp.id} to={`${routePrefix}/blog/${rp.slug}`} className="blog-post__related-card glass-card">
                  <div className="blog-post__related-image-wrap">
                    <img src={rp.cardImage} alt={rp.title} className="blog-post__related-image" loading="lazy" />
                  </div>
                  <div className="blog-post__related-body">
                    <span className="tag">{rp.tag}</span>
                    <h4 className="blog-post__related-heading">{rp.title}</h4>
                    <span className="blog-card__link">{ui.blog.readArticle} →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
