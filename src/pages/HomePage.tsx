
import {
  ArrowLeft,
  ArrowUpLeft,
  Building2,
  Check,
  Factory,
  Flame,
  Layers3,
  ShieldCheck,
  Wind,
  Wrench,
} from "lucide-react";

import "../styles/home.css";
import "../styles/home-refinement.css";

import { Link } from "react-router";

import SectionHeading from "../components/common/SectionHeading";
import { imageAssets } from "../data/imageAssets";
import ProductCard from "../components/common/ProductCard";
import InquiryForm from "../components/forms/InquiryForm";

import { products } from "../data/products";
import { articles } from "../data/articles";

import "../styles/home.css";

const industries = [
  {
    icon: Factory,
    title: "صنایع فولاد",
    description: "پوشش‌های نسوز کوره‌ها و تجهیزات فرایندی",
  },
  {
    icon: Layers3,
    title: "صنایع سیمان",
    description: "مصالح مقاوم برای سامانه‌های حرارتی",
  },
  {
    icon: Flame,
    title: "صنایع فلزات",
    description: "راهکارهای حرارتی برای فرایندهای فلزکاری",
  },
  {
    icon: Wind,
    title: "صنایع انرژی",
    description: "عایق‌کاری و حفاظت تجهیزات حرارتی",
  },
];

const capabilities = [
  "بررسی شرایط واقعی فرایند",
  "انتخاب مواد بر اساس الزامات فنی",
  "توجه به روش اجرا و نصب",
  "نگاه مهندسی به عملکرد بلندمدت",
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero__background" />

        <div className="container home-hero__grid">
          <div className="home-hero__content">
            <div className="hero-eyebrow">
              <span />
              ENGINEERING / MATERIALS / INDUSTRY
            </div>

            <h1>
              پایداری در قلب
              <br />
              <span>داغ‌ترین فرایندها</span>
            </h1>

            <p className="home-hero__description">
              نگاهی مهندسی به دنیای مواد نسوز، عایق‌های حرارتی
              و راهکارهای تخصصی حفاظت از تجهیزات صنعتی.
            </p>

            <div className="home-hero__actions">
              <Link to="/products" className="button button-copper">
                مشاهده محصولات
                <ArrowUpLeft size={18} />
              </Link>

              <Link to="/services" className="hero-text-link">
                آشنایی با خدمات مهندسی
                <ArrowLeft size={17} />
              </Link>
            </div>

            <div className="home-hero__features">
              <div>
                <ShieldCheck size={19} />
                <span>انتخاب مهندسی</span>
              </div>

              <div>
                <Layers3 size={19} />
                <span>تنوع مواد نسوز</span>
              </div>

              <div>
                <Wrench size={19} />
                <span>نگاه اجرایی</span>
              </div>
            </div>
          </div>

          <div className="home-hero__visual">
            <div className="hero-visual__image">
              <div className="hero-visual__overlay" />

              <div className="hero-visual__coordinate">
                INDUSTRIAL
                <br />
                MATERIALS
                <br />
                ENGINEERING
              </div>

              <div className="hero-visual__bottom">
                <span>01 / MATERIAL SCIENCE</span>
                <span>THERMAL SYSTEMS</span>
              </div>
            </div>

            <div className="hero-floating-card">
              <div className="hero-floating-card__icon">
                <Flame size={25} />
              </div>

              <div>
                <strong>محافظت در شرایط سخت</strong>
                <span>مهندسی برای عملکرد حرارتی پایدار</span>
              </div>
            </div>

            <div className="hero-visual__number">01</div>
          </div>
        </div>

        <div className="home-hero__bottom">
          <div className="container">
            <span>REFRACTORY SOLUTIONS</span>
            <span className="home-hero__scroll">
              برای کشف بیشتر اسکرول کنید
              <ArrowLeft size={15} />
            </span>
          </div>
        </div>
      </section>

      <section className="home-intro">
        <div className="container home-intro__grid">
          <div className="home-intro__label">
            <span>01</span>
            <span>ABOUT THE MATERIALS</span>
          </div>

          <div className="home-intro__content">
            <h2>
              عملکرد تجهیزات صنعتی، از انتخاب درست مواد آغاز می‌شود.
            </h2>

            <p>
              در صنایع سنگین، مواد نسوز و عایق‌های حرارتی تنها
              اجزای مصرفی نیستند؛ آن‌ها بخشی از طراحی و عملکرد
              تجهیزات به شمار می‌روند. شناخت شرایط فرایند،
              انتخاب ترکیب مناسب و اجرای صحیح، در عملکرد نهایی
              سامانه نقش تعیین‌کننده دارد.
            </p>

            <Link to="/about" className="text-link">
              آشنایی بیشتر
              <ArrowUpLeft size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-products section-space" id="featured-products">
        <div className="container">
          <SectionHeading
            eyebrow="PRODUCT COLLECTION"
            title="راهکارها و خانواده محصولات"
            description="نگاهی به گروه‌های اصلی مواد نسوز و عایق‌های مورد استفاده در تجهیزات صنعتی."
          />

          <div className="product-grid">
            {products.slice(0, 3).map((product, index) => (
              <ProductCard
                product={product}
                index={index}
                key={product.id}
              />
            ))}
          </div>

          <div className="home-section-footer">
            <span>PRODUCTS / 01—06</span>

            <Link to="/products" className="button button-outline">
              مشاهده همه محصولات
              <ArrowUpLeft size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="home-engineering">
        <div className="home-engineering__image">
          <img
            src={imageAssets.engineeringProcess}
            alt="فرایند مهندسی و بررسی تجهیزات صنعتی"
            loading="lazy"
          />

          <div className="home-engineering__image-caption">
            MATERIAL SELECTION
            <span>ENGINEERING APPROACH</span>
          </div>
        </div>

        <div className="home-engineering__content">
          <span className="section-eyebrow">ENGINEERING APPROACH</span>

          <h2>
            انتخاب ماده،
            <br />
            فراتر از یک مشخصه فنی
          </h2>

          <p>
            عملکرد یک پوشش نسوز به مجموعه‌ای از عوامل وابسته است.
            بررسی شرایط کاری، طراحی لایه‌ها و توجه به فرایند نصب،
            بخش مهمی از تصمیم‌گیری مهندسی را تشکیل می‌دهند.
          </p>

          <div className="engineering-list">
            {capabilities.map((item) => (
              <div key={item}>
                <span>
                  <Check size={15} />
                </span>
                {item}
              </div>
            ))}
          </div>

          <Link to="/services" className="button button-copper">
            مشاهده خدمات مهندسی
            <ArrowUpLeft size={17} />
          </Link>
        </div>
      </section>

      <section className="home-industries section-space">
        <div className="container">
          <SectionHeading
            eyebrow="INDUSTRIES"
            title="نگاهی به صنایع هدف"
            description="بررسی کاربرد مواد نسوز و سامانه‌های عایق حرارتی در صنایع مختلف."
          />

          <div className="industry-grid">
            {industries.map(({ icon: Icon, title, description }, index) => (
              <Link
                to="/industries"
                className="industry-card"
                key={title}
              >
                <div className="industry-card__top">
                  <span>0{index + 1}</span>
                  <Icon size={28} strokeWidth={1.5} />
                </div>

                <h3>{title}</h3>
                <p>{description}</p>

                <span className="industry-card__arrow">
                  <ArrowUpLeft size={18} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-dark-banner">
        <div className="container home-dark-banner__inner">
          <div>
            <span className="section-eyebrow">
              TECHNICAL SERVICES
            </span>

            <h2>
              هر پروژه صنعتی،
              <br />
              نیازمند راهکار متناسب است.
            </h2>

            <p>
              از انتخاب مواد تا طراحی و اجرای پوشش‌های نسوز؛
              جزئیات فنی، مسیر رسیدن به عملکرد مناسب را شکل می‌دهند.
            </p>
          </div>

          <Link to="/contact" className="button button-copper">
            ارتباط برای مشاوره
            <ArrowUpLeft size={18} />
          </Link>

          <div className="home-dark-banner__symbol">
            <Building2 size={130} strokeWidth={0.65} />
          </div>
        </div>
      </section>

      <section className="home-knowledge section-space">
        <div className="container">
          <div className="home-knowledge__heading">
            <SectionHeading
              eyebrow="TECHNICAL KNOWLEDGE"
              title="دانش فنی و مقالات"
              description="مطالب آموزشی برای شناخت بهتر مواد نسوز و فرایندهای حرارتی."
            />

            <Link to="/knowledge" className="text-link">
              مشاهده همه مقالات
              <ArrowUpLeft size={17} />
            </Link>
          </div>

          <div className="article-preview-grid">
            {articles.slice(0, 2).map((article, index) => (
              <Link
                to={`/knowledge/${article.slug}`}
                className="article-preview"
                key={article.slug}
              >
                <div className="article-preview__image">
                  <img src={article.image} alt={article.title} loading="lazy" />
                  <span>0{index + 1}</span>
                </div>

                <div className="article-preview__body">
                  <span>{article.category}</span>

                  <h3>{article.title}</h3>

                  <p>{article.excerpt}</p>

                  <div>
                    مطالعه مقاله
                    <ArrowUpLeft size={16} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-inquiry section-space" id="inquiry">
        <div className="container home-inquiry__grid">
          <div className="home-inquiry__copy">
            <span className="section-eyebrow">GET IN TOUCH</span>

            <h2>
              درباره نیاز فنی
              <br />
              پروژه خود صحبت کنیم.
            </h2>

            <p>
              درخواست خود را ثبت کنید تا اطلاعات لازم برای بررسی
              فنی و انتخاب محصول مشخص شود.
            </p>

            <div className="home-inquiry__note">
              <ShieldCheck size={22} />
              <span>
                ارائه اطلاعات دقیق‌تر درباره شرایط کاری به بررسی
                بهتر نیاز پروژه کمک می‌کند.
              </span>
            </div>
          </div>

          <InquiryForm compact />
        </div>
      </section>
    </>
  );
}

