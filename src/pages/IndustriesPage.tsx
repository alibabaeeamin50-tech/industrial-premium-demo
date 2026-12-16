
import {
  ArrowUpLeft,
  Factory,
  Flame,
  Fuel,
  Layers3,
  Mountain,
  Zap,
} from "lucide-react";

import { Link } from "react-router";

import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import { imageAssets } from "../data/imageAssets";

import "../styles/pages.css";

const industries = [
  {
    title: "صنایع فولاد",
    icon: Factory,
    image:
      imageAssets.refractoryBricks,
    description:
      "کوره‌ها، تجهیزات ذوب، خطوط انتقال مذاب و سامانه‌های حرارتی.",
    areas: ["کوره‌های صنعتی", "تجهیزات ریخته‌گری", "پوشش‌های نسوز"],
  },
  {
    title: "صنایع سیمان",
    icon: Layers3,
    image:
      imageAssets.cementIndustry,
    description:
      "تجهیزات حرارتی و بخش‌های مختلف فرایند تولید سیمان.",
    areas: ["کوره دوار", "پیش‌گرم‌کن", "کانال‌های حرارتی"],
  },
  {
    title: "صنایع فلزات غیرآهنی",
    icon: Flame,
    image:
      imageAssets.industrialCastables,
    description:
      "فرایندهای ذوب و عملیات حرارتی فلزات مختلف.",
    areas: ["تجهیزات ذوب", "پاتیل‌ها", "محفظه‌های حرارتی"],
  },
  {
    title: "نفت و پتروشیمی",
    icon: Fuel,
    image:
      imageAssets.petrochemicalIndustry,
    description:
      "تجهیزات فرایندی و سامانه‌های دارای شرایط دمایی ویژه.",
    areas: ["هیترهای صنعتی", "داکت‌ها", "عایق حرارتی"],
  },
  {
    title: "صنایع معدنی",
    icon: Mountain,
    image:
      imageAssets.miningIndustry,
    description:
      "بخش‌های حرارتی و تجهیزات مورد استفاده در زنجیره فرآوری مواد معدنی.",
    areas: ["فرآوری مواد", "کوره‌ها", "تجهیزات انتقال"],
  },
  {
    title: "صنایع انرژی",
    icon: Zap,
    image:
      imageAssets.energyIndustry,
    description:
      "سامانه‌های حرارتی و تجهیزات نیازمند عایق‌کاری تخصصی.",
    areas: ["تجهیزات حرارتی", "واحدهای انرژی", "عایق‌کاری"],
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="INDUSTRIES"
        title="صنایع و حوزه‌های کاربرد"
        description="نگاهی به کاربرد مواد نسوز و عایق‌های حرارتی در صنایع مختلف."
      />

      <section className="industries-section section-space">
        <div className="container">
          <SectionHeading
            eyebrow="APPLICATION FIELDS"
            title="راهکارها برای فرایندهای متفاوت"
            description="نوع ماده و ساختار پوشش باید متناسب با شرایط هر صنعت و تجهیز انتخاب شود."
          />

          <div className="industries-full-grid">
            {industries.map(({ title, icon: Icon, image, description, areas }, index) => (
              <article className="industry-full-card" key={title}>
                <div className="industry-full-card__image">
                  <img src={image} alt={title} loading="lazy" />

                  <span>0{index + 1}</span>
                </div>

                <div className="industry-full-card__content">
                  <div className="industry-full-card__icon">
                    <Icon size={25} />
                  </div>

                  <h3>{title}</h3>

                  <p>{description}</p>

                  <div className="industry-area-tags">
                    {areas.map((area) => (
                      <span key={area}>{area}</span>
                    ))}
                  </div>

                  <Link to="/contact">
                    بررسی نیاز این صنعت
                    <ArrowUpLeft size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

