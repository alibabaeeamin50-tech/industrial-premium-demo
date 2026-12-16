
import { useState } from "react";

import { ArrowUpLeft, BookOpen, Clock3 } from "lucide-react";

import { Link } from "react-router";

import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";

import { articles } from "../data/articles";

import "../styles/pages.css";

export default function KnowledgePage() {
  const [search, setSearch] = useState("");

  const filteredArticles = articles.filter((article) => {
    const text = `${article.title} ${article.excerpt} ${article.category}`;

    return text.toLowerCase().includes(search.trim().toLowerCase());
  });

  return (
    <>
      <PageHero
        eyebrow="TECHNICAL KNOWLEDGE"
        title="مرکز دانش فنی"
        description="مطالب آموزشی درباره مواد نسوز، عایق‌های حرارتی و فناوری‌های صنعتی."
      />

      <section className="knowledge-section section-space">
        <div className="container">
          <div className="knowledge-heading-row">
            <SectionHeading
              eyebrow="ARTICLES & INSIGHTS"
              title="مقالات و آموزش‌ها"
              description="مطالعه مطالب منتخب در زمینه مهندسی مواد نسوز."
            />

            <label className="knowledge-search">
              <BookOpen size={18} />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="جست‌وجو در مقالات..."
              />
            </label>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="knowledge-grid">
              {filteredArticles.map((article, index) => (
                <article className="knowledge-card" key={article.slug}>
                  <Link
                    to={`/knowledge/${article.slug}`}
                    className="knowledge-card__image"
                  >
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                    />

                    <span>ARTICLE / 0{index + 1}</span>
                  </Link>

                  <div className="knowledge-card__body">
                    <div className="knowledge-card__meta">
                      <span>{article.category}</span>

                      <span>
                        <Clock3 size={14} />
                        {article.readTime}
                      </span>
                    </div>

                    <h3>
                      <Link to={`/knowledge/${article.slug}`}>
                        {article.title}
                      </Link>
                    </h3>

                    <p>{article.excerpt}</p>

                    <Link
                      to={`/knowledge/${article.slug}`}
                      className="text-link"
                    >
                      مطالعه مقاله
                      <ArrowUpLeft size={17} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="catalog-empty">
              <BookOpen size={40} />
              <h3>مقاله‌ای پیدا نشد</h3>
              <p>عبارت دیگری را جست‌وجو کنید.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
