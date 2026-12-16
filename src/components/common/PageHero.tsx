
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

import { resolvePageHeroImage } from "../../data/pageHeroImages";

import "./page-hero.css";
import "./page-hero-premium.css";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
}: PageHeroProps) {
  const heroImage = image ?? resolvePageHeroImage(eyebrow);

  return (
    <section className="page-hero">
      <div className="page-hero__ambient" />

      <div className="container page-hero__inner">

        <div className="page-hero__content">

          <div className="page-hero__breadcrumb">
            <Link to="/">صفحه اصلی</Link>
            <ArrowLeft size={15} />
            <span>{eyebrow}</span>
          </div>

          <div className="page-hero__eyebrow">
            <span />
            {eyebrow}
          </div>

          <h1>{title}</h1>

          <p>{description}</p>

          <div className="page-hero__rule">
            <span />
            <small>MATERIAL ENGINEERING / INDUSTRIAL SYSTEMS</small>
          </div>

        </div>

        <div className="page-hero__visual">

          <div className="page-hero__image-frame">

            <img
              src={heroImage}
              alt={imageAlt ?? title}
              loading="eager"
              fetchPriority="high"
            />

            <div className="page-hero__image-overlay" />

            <div className="page-hero__image-top">
              <span>INDUSTRIAL</span>
              <span>ENGINEERING</span>
            </div>

            <div className="page-hero__image-bottom">
              <span>REFRACTORY SYSTEMS</span>
              <span>01 / 07</span>
            </div>

          </div>

          <div className="page-hero__image-accent" />

          <div className="page-hero__visual-coordinate">
            <span>R</span>
            <small>ENGINEERED MATERIALS</small>
          </div>

        </div>

      </div>
    </section>
  );
}
