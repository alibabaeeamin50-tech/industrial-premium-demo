
import { useState } from "react";

import {
  Factory,
  Layers3,
  Flame,
} from "lucide-react";

import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import { imageAssets } from "../data/imageAssets";

import "../styles/pages.css";

const scenarios = [
  {
    id: 1,
    type: "steel",
    category: "فولاد",
    title: "پوشش نسوز تجهیزات حرارتی",
    description:
      "بررسی ساختار پوشش و انتخاب مصالح مناسب برای شرایط حرارتی و شیمیایی تجهیزات.",
    image:
      imageAssets.refractoryBricks,
    icon: Factory,
  },
  {
    id: 2,
    type: "cement",
    category: "سیمان",
    title: "عایق‌کاری سامانه‌های حرارتی",
    description:
      "نگاه مهندسی به انتخاب لایه‌های نسوز و عایق برای تجهیزات حرارتی.",
    image:
      imageAssets.cementIndustry,
    icon: Layers3,
  },
  {
    id: 3,
    type: "steel",
    category: "فولاد",
    title: "انتخاب مواد برای تجهیزات ذوب",
    description:
      "بررسی عوامل مؤثر بر انتخاب مصالح در تماس با شرایط دمایی سخت.",
    image:
      imageAssets.industrialCastables,
    icon: Flame,
  },
];

const filters = [
  { id: "all", label: "همه موارد" },
  { id: "steel", label: "فولاد" },
  { id: "cement", label: "سیمان" },
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredScenarios = scenarios.filter(
    (item) =>
      activeFilter === "all" || item.type === activeFilter
  );

  return (
    <>
      <PageHero
        eyebrow="APPLICATION SCENARIOS"
        title="نمونه کاربردهای صنعتی"
        description="مروری مفهومی بر موقعیت‌هایی که مهندسی مواد نسوز در آن‌ها اهمیت دارد."
      />

      <section className="projects-section section-space">
        <div className="container">
          <SectionHeading
            eyebrow="INDUSTRIAL APPLICATIONS"
            title="سناریوهای کاربردی"
            description="این موارد نمونه‌های آموزشی و طراحی هستند و به‌عنوان سوابق واقعی پروژه ارائه نمی‌شوند."
          />

          <div className="project-filters">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter.id}
                aria-pressed={activeFilter === filter.id}
                className={
                  activeFilter === filter.id
                    ? "project-filter active"
                    : "project-filter"
                }
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {filteredScenarios.map(({ id, category, title, description, image, icon: Icon }) => (
              <article className="project-card" key={id}>
                <div className="project-card__image">
                  <img src={image} alt={title} loading="lazy" />

                  <span>نمونه کاربرد</span>
                </div>

                <div className="project-card__body">
                  <div className="project-card__category">
                    <Icon size={16} />
                    {category}
                  </div>

                  <h3>{title}</h3>

                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

