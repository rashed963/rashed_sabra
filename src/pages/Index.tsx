import { useState } from "react";
import { Link } from "react-router-dom";
import HumanNetworkHero from "../components/HumanNetworkHero";
import Layout from "../components/Layout";
import { blogPostPath } from "../config/routes";
import { siteConfig } from "../config/site";
import { getLatestBlogPosts } from "../features/blog/selectors";
import { useLanguage } from "../features/i18n/language";
import "./homepage.css";

const Index = () => {
  const { language, direction, routes, copy } = useLanguage();
  const content = copy.landing;
  const [selected, setSelected] = useState(0);
  const example = content.cases[selected];
  const arrow = direction === "rtl" ? "←" : "→";

  return (
    <Layout>
      <div className="folio" dir={direction}>
        <section className="folio-wrap folio-hero" aria-labelledby="homepage-title">
          <div className="hero-copy">
            <h1 id="homepage-title">{siteConfig.profile.name[language]}</h1>
            <p className="folio-role">{content.role}</p>
            <div className="folio-intro"><p>{content.lede}</p><p>{content.scope}</p></div>
            <p className="folio-question">{content.question}</p>
            <div className="folio-links">
              <a className="folio-action" href="#decision">{content.primary}<span aria-hidden="true">↓</span></a>
              <a href="#selected-thoughts">{content.secondary}</a>
            </div>
          </div>
          <HumanNetworkHero />
        </section>

        <section id="decision" className="decision" aria-labelledby="beliefs-title">
          <div className="folio-wrap">
            <p className="folio-label">{content.label}</p>
            <h2 id="beliefs-title">{content.heading}</h2>
            <div className="case-choices" role="group" aria-labelledby="beliefs-title">
              {content.cases.map((item, index) => (
                <button key={index} type="button" aria-pressed={selected === index} aria-controls="decision-answer" onClick={() => setSelected(index)}>
                  {item.label}
                </button>
              ))}
            </div>
            <div id="decision-answer" className="case-answer" aria-live="polite" aria-atomic="true">
              <div><p className="folio-label">{content.request}</p><p className="request-text">{example.request}</p></div>
              <div><p className="folio-label">{content.recommendation}</p><p className="action-text">{example.action}</p><p>{example.reason}</p></div>
            </div>
            <p className="folio-takeaway">{content.view}</p>
          </div>
        </section>

        <section id="proof-title" className="folio-wrap folio-proof" aria-labelledby="journey-title">
          <div><p className="folio-label">{content.evidence}</p><h2 id="journey-title">{content.proofTitle}</h2></div>
          <div>
            <ul className="folio-contributions">
              {content.contributions.map(item => (
                <li key={item.label}><strong>{item.label}</strong> {item.text}</li>
              ))}
            </ul>
            <div className="folio-links">
            <Link to={routes.journey + "#proof-of-work"}>{content.journey} <span aria-hidden="true">{arrow}</span></Link>
            <Link to={routes.cv} state={{ from: routes.home }}>{content.cv}</Link>
          </div></div>
        </section>

        <section className="folio-wrap folio-writing" id="selected-thoughts" aria-labelledby="thoughts-title">
          <div className="writing-head"><h2 id="thoughts-title">{content.writing}</h2><Link to={routes.blog}>{content.archive} <span aria-hidden="true">{arrow}</span></Link></div>
          {getLatestBlogPosts(2, language).map(post => (
            <Link className="writing-row" key={post.slug} to={blogPostPath(post.slug, language)}>
              <img src={post.image} alt="" width="144" height="96" loading="lazy" />
              <div><p className="folio-label">{post.date} · {post.readTime} {copy.common.readLabel}</p><h3>{post.title}</h3></div>
              <span aria-hidden="true">{arrow}</span>
            </Link>
          ))}
        </section>
      </div>
    </Layout>
  );
};
export default Index;
