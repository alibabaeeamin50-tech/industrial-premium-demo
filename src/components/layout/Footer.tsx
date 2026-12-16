
import {
  
  ArrowUp,
  ArrowUpLeft,
  BookOpen,
  Factory,
  Layers3,
 
  ShieldCheck,
} from "lucide-react";

import { Link } from "react-router";

import { imageAssets } from "../../data/imageAssets";

import "./footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="container footer-grid">
          <div className="footer-brand">
            
<Link to="/" className="footer-brand__logo">

  <img
    src={imageAssets.logo}
    alt=""
    className="footer-brand__image"
  />

  <span>
    <strong>مهندسی مواد نسوز</strong>
    <small>REFRACTORY ENGINEERING</small>
  </span>

</Link>


            <p>
              مروری بر راهکارهای مهندسی، محصولات نسوز و فناوری‌های
              عایق‌کاری حرارتی در صنایع سنگین.
            </p>

            <span className="footer-demo-tag">
              CONCEPTUAL WEBSITE DEMO
            </span>
          </div>

          <div className="footer-links">
            <h4>دسترسی سریع</h4>

            <Link to="/about">درباره ما</Link>
            <Link to="/products">محصولات</Link>
            <Link to="/services">خدمات مهندسی</Link>
            <Link to="/projects">پروژه‌ها</Link>
          </div>

          <div className="footer-links">
            <h4>بخش‌های تخصصی</h4>

            <Link to="/industries">
              <Factory size={15} />
              صنایع هدف
            </Link>

            <Link to="/knowledge">
              <BookOpen size={15} />
              دانش فنی
            </Link>

            <Link to="/products">
              <Layers3 size={15} />
              کاتالوگ محصولات
            </Link>

            <Link to="/contact">
              <ShieldCheck size={15} />
              درخواست مشاوره
            </Link>
          </div>

          <div className="footer-contact">
            <h4>ارتباط با بخش فنی</h4>

            <p>
              برای دریافت اطلاعات فنی یا ارسال درخواست، از فرم ارتباطی
              استفاده کنید.
            </p>

            <Link to="/contact" className="footer-contact__button">
              ثبت درخواست
              <ArrowUpLeft size={17} />
            </Link>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom__inner">
          <p>
            این وب‌سایت یک طرح مفهومی است و اطلاعات شرکت، محصولات و
            تماس باید پس از تأیید کارفرما جایگزین شوند.
          </p>

          <Link to="/" className="footer-back-top">
            بازگشت به بالا
            <ArrowUp size={15} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
