
import {
  ArrowUpLeft,
  ClipboardCheck,
  DraftingCompass,
  Flame,
  HardHat,
  Layers3,
  Wrench,
} from "lucide-react";

import { Link } from "react-router";

import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";

import "../styles/pages.css";

const services = [
  {
    icon: ClipboardCheck,
    number: "01",
    title: "بررسی شرایط فرایندی",
    description:
      "تحلیل شرایط کاری تجهیزات، دمای فرایند، تنش‌های محیطی و نیازهای عملکردی پوشش.",
  },
  {
    icon: DraftingCompass,
    number: "02",
    title: "مشاوره انتخاب مواد",
    description:
      "بررسی ویژگی‌های مواد نسوز و انتخاب ترکیب مناسب با توجه به نیاز هر کاربرد.",
  },
  {
    icon: Layers3,
    number: "03",
    title: "طراحی پوشش نسوز",
    description:
      "نگاه به ساختار لایه‌ها، جزئیات هندسی و الزامات اجرایی پوشش‌های حرارتی.",
  },
  {
    icon: HardHat,
    number: "04",
    title: "نصب و اجرای نسوز",
    description:
      "اجرای مصالح و اجزای نسوز با توجه به دستورالعمل‌های فنی و شرایط کارگاهی.",
  },
  {
    icon: Wrench,
    number: "05",
    title: "تعمیر و نگهداری",
    description:
      "بررسی آسیب‌ها و ارائه رویکرد مناسب برای نگهداری و تعمیر پوشش‌های نسوز.",
  },
  {
    icon: Flame,
    number: "06",
    title: "راه‌اندازی حرارتی",
    description:
      "توجه به الزامات خشک‌کردن، گرم‌کردن اولیه و آماده‌سازی تجهیزات حرارتی.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="ENGINEERING SERVICES"
        title="خدمات مهندسی و اجرایی"
        description="از شناخت شرایط فرایند تا طراحی، انتخاب مصالح و اجرای پوشش‌های نسوز."
      />

      <section className="services-section section-space">
        <div className="container">
          <SectionHeading
            eyebrow="OUR CAPABILITIES"
            title="مراحل یک راهکار مهندسی"
            description="هر خدمت بخشی از زنجیره تصمیم‌گیری و اجرای سامانه‌های حرارتی است."
          />

          <div className="service-grid">
            {services.map(({ icon: Icon, number, title, description }) => (
              <article className="service-card" key={number}>
                <div className="service-card__top">
                  <span>{number}</span>
                  <Icon size={30} strokeWidth={1.5} />
                </div>

                <h3>{title}</h3>

                <p>{description}</p>

                <div className="service-card__line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="service-process">
        <div className="container service-process__grid">
          <div>
            <span className="section-eyebrow">
              PROCESS
            </span>

            <h2>از مسئله تا راهکار</h2>

            <p>
              شناخت دقیق پروژه، امکان انتخاب آگاهانه‌تر مواد و
              روش اجرا را فراهم می‌کند.
            </p>
          </div>

          <div className="service-process__steps">
            {[
              "دریافت اطلاعات اولیه پروژه",
              "بررسی شرایط و نیاز فنی",
              "تعیین گزینه‌های قابل بررسی",
              "ارائه راهکار و الزامات اجرایی",
            ].map((step, index) => (
              <div key={step}>
                <span>0{index + 1}</span>
                <strong>{step}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-cta section-space">
        <div className="container inner-cta__inner">
          <div>
            <span className="section-eyebrow">
              TECHNICAL CONSULTATION
            </span>

            <h2>پروژه شما چه نیاز فنی دارد؟</h2>

            <p>
              اطلاعات اولیه پروژه را از طریق فرم مشاوره ارسال کنید.
            </p>
          </div>

          <Link to="/contact" className="button button-copper">
            ثبت درخواست
            <ArrowUpLeft size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
