import { Link, Navigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { siteConfig } from "../config/site";
import { useLanguage } from "../features/i18n/language";
import { getBlogPostBySlug } from "../features/blog/selectors";

const renderInline = (text: string) =>
  text
    .split(/(\*\*.+?\*\*|\[[^\]\n]+\]\(https:\/\/[^\s)]+\))/g)
    .filter(Boolean)
    .map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      const link = part.match(/^\[([^\]\n]+)\]\((https:\/\/[^\s)]+)\)$/);
      if (!link) return part;
      return (
        <a key={index} href={link[2]} className="underline underline-offset-4">
          {link[1]}
        </a>
      );
    });

const renderBlock = (block: string, index: number) => {
  const headingMatch = block.match(/^(#{1,3})\s+(.+)$/);
  if (headingMatch) {
    const level = headingMatch[1].length;
    const text = headingMatch[2].trim();

    if (level === 1) {
      return (
        <h2 key={index} className="article-heading article-heading--primary">
          {renderInline(text)}
        </h2>
      );
    }

    if (level === 2) {
      return (
        <h3 key={index} className="article-heading article-heading--secondary">
          {renderInline(text)}
        </h3>
      );
    }

    return (
      <h4 key={index} className="article-heading article-heading--tertiary">
        {renderInline(text)}
      </h4>
    );
  }

  if (block.startsWith(">")) {
    const quote = block
      .split("\n")
      .map((line) => line.replace(/^>\s?/, "").trim())
      .filter(Boolean)
      .join(" ");

    return (
      <blockquote key={index} className="article-quote">
        {renderInline(quote)}
      </blockquote>
    );
  }

  const listLines = block
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => /^-\s+/.test(line));

  if (listLines.length > 0 && listLines.length === block.split("\n").filter(Boolean).length) {
    return (
      <ul key={index} className="article-list">
        {listLines.map((line, lineIndex) => (
          <li key={`${index}-${lineIndex}`}>{renderInline(line.replace(/^-\s+/, ""))}</li>
        ))}
      </ul>
    );
  }

  return (
    <p key={index} className="article-paragraph">
      {renderInline(block.replace(/\n/g, " "))}
    </p>
  );
};

const BlogPost = () => {
  const { language, routes, copy } = useLanguage();
  const { slug } = useParams<{ slug: string }>();
  const post = getBlogPostBySlug(slug, language);

  if (!post) {
    return <Navigate to={routes.blog} replace />;
  }

  return (
    <Layout>
      <article className="site-page article-page">
        <header className="interior-hero article-hero">
          <div className="reading-shell">
          <Link to={routes.blog} className="editorial-back-link">
            {copy.common.backToBlog}
          </Link>

          <div className="article-hero__copy">
            <div className="editorial-meta">
              <span className="editorial-meta__strong">{post.tag}</span>
              <span aria-hidden="true">·</span>
              <time>{post.date}</time>
              <span aria-hidden="true">·</span>
              <span>
                {post.readTime} {copy.common.readLabel}
              </span>
            </div>

            <h1 className="interior-title">{post.title}</h1>
            <p className="interior-lede">{post.excerpt}</p>
          </div>
          </div>
        </header>

        <div className="paper-section article-reading">
          <div className="reading-shell">
            <img
              src={post.image}
              alt={post.title}
              className="article-cover"
            />
            <div className="article-body">
              {post.content.map((block, index) => renderBlock(block, index))}
            </div>
          </div>
        </div>

        <footer className="article-next">
          <div className="reading-shell">
            <p className="section-label">
              <span>03</span>
              <span>{copy.blog.discussionLabel}</span>
            </p>
            <h2>{copy.blog.discussionTitle}</h2>
            <p>{copy.blog.discussionBody}</p>
            <a
              href={siteConfig.external.linkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-button editorial-button--primary"
            >
              {copy.common.linkedInCta}
            </a>
          </div>
        </footer>
      </article>
    </Layout>
  );
};

export default BlogPost;
