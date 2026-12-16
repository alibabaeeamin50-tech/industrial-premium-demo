
import {
  ArrowUpLeft,
  Compass,
  Microscope,
  ShieldCheck,
  Target,
} from "lucide-react";

import { Link } from "react-router";

import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import { imageAssets } from "../data/imageAssets";

import "../styles/pages.css";

const principles = [
  {
    icon: Target,
    title: "شناخت دقیق نیاز",
    description:
      "بررسی شرایط فرایند و الزامات هر تجهیز پیش از پیشنهاد راهکار.",
  },
  {
    icon: Microscope,
    title: "نگاه تخصصی",
    description:
      "توجه به ویژگی‌های فنی، ساختار مواد و سازگاری با محیط کاری.",
  },
  {
    icon: ShieldCheck,
    title: "کیفیت در اجرا",
    description:
      "اهمیت طراحی مناسب و رعایت اصول فنی در نصب و بهره‌برداری.",
  },
  {
    icon: Compass,
    title: "رویکرد مهندسی",
    description:
      "توجه به عملکرد کل سامانه به‌جای تمرکز بر یک مشخصه منفرد.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT"
        title="درباره مهندسی مواد نسوز"
        description="نگاهی به اصول طراحی، انتخاب مصالح و نقش مهندسی در سامانه‌های حرارتی صنعتی."
      />

      <section className="about-intro section-space">
        <div className="container about-intro__grid">
          <div>
            <span className="section-eyebrow">
              MATERIAL ENGINEERING
            </span>

            <h2>
              درک شرایط فرایند،
              <br />
              نقطه شروع یک انتخاب مناسب است.
            </h2>
          </div>

          <div>
            <p>
              تجهیزات حرارتی در صنایع سنگین با مجموعه‌ای از
              تنش‌های دمایی، شیمیایی و مکانیکی روبه‌رو هستند.
              در چنین محیطی، عملکرد مناسب پوشش نسوز به شناخت
              دقیق شرایط بهره‌برداری وابسته است.
            </p>

            <p>
              این وب‌سایت مفهومی، ساختار معرفی محصولات، خدمات
              مهندسی، حوزه‌های کاربرد و محتوای دانش فنی را
              برای یک مجموعه فعال در صنعت مواد نسوز نمایش می‌دهد.
            </p>

            <Link to="/services" className="text-link">
              آشنایی با خدمات مهندسی
              <ArrowUpLeft size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="about-visual">
        <div className="about-visual__image">
          <img
            src={imageAssets.industrialEngineering}
            alt="محیط صنعتی و فعالیت مهندسی"
            loading="lazy"
          />
        </div>

        <div className="about-visual__caption">
          <span>01 — INDUSTRIAL SYSTEMS</span>
          <strong>ENGINEERING THROUGH UNDERSTANDING</strong>
        </div>
      </section>

      <section className="about-principles section-space">
        <div className="container">
          <SectionHeading
            eyebrow="CORE PRINCIPLES"
            title="اصول یک رویکرد مهندسی"
            description="چهار محور کلیدی در انتخاب و اجرای راهکارهای مواد نسوز."
          />

          <div className="principle-grid">
            {principles.map(({ icon: Icon, title, description }, index) => (
              <article className="principle-card" key={title}>
                <span className="principle-card__number">
                  0{index + 1}
                </span>

                <Icon size={30} strokeWidth={1.5} />

                <h3>{title}</h3>

                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-disclaimer">
        <div className="container">
          <strong>درباره این نسخه</strong>

          <p>
            این صفحه محتوای مفهومی دارد. تاریخچه، اعضای تیم،
            گواهینامه‌ها، سوابق و اطلاعات واقعی مجموعه باید پس
            از دریافت مستندات رسمی تکمیل شوند.
          </p>
        </div>
      </section>
    </>
  );
}

