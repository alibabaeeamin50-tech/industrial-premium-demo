
import { Link, useParams } from "react-router";

import {
  ArrowUpLeft,
  BookOpen,
  Clock3,
} from "lucide-react";

import PageHero from "../components/common/PageHero";

import { articles } from "../data/articles";

import "../styles/pages.css";

export default function ArticlePage() {
  const { slug } = useParams();

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <div className="container not-found-inline">
        <h2>مقاله موردنظر پیدا نشد.</h2>

        <Link to="/knowledge" className="button button-primary">
          بازگشت به دانش فنی
        </Link>
      </div>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        description={article.excerpt}
      />

      <article className="article-detail section-space">
        <div className="container article-detail__container">
          <div className="article-detail__cover">
            <img src={article.image} alt={article.title} />

            <div className="article-detail__cover-label">
              TECHNICAL KNOWLEDGE
            </div>
          </div>

          <div className="article-detail__meta">
            <span>
              <BookOpen size={16} />
              {article.category}
            </span>

            <span>
              <Clock3 size={16} />
              زمان مطالعه: {article.readTime}
            </span>
          </div>

          <div className="article-detail__body">
            {article.sections.map((section, index) => (
              <section key={section.heading}>
                <span>0{index + 1} / TECHNICAL NOTE</span>

                <h2>{section.heading}</h2>

                <p>{section.body}</p>
              </section>
            ))}
          </div>

          <div className="article-detail__footer">
            <Link to="/knowledge" className="text-link">
              بازگشت به مقالات
              <ArrowUpLeft size={17} />
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
