
import { Link, useParams } from "react-router";

import {
  ArrowUpLeft,
  Check,
  Download,
  FileText,
  MessageCircle,
} from "lucide-react";

import PageHero from "../components/common/PageHero";

import "../styles/catalog.css";
import "../styles/catalog-refinement.css";

import { products } from "../data/products";
import { downloadProductSheet } from "../utils/downloadProductSheet";

import "../styles/pages.css";
import "../styles/catalog.css";

export default function ProductDetailsPage() {
  const { slug } = useParams();

  const product = products.find((item) => item.slug === slug);

  if (!product) {
    return (
      <div className="container not-found-inline">
        <h2>محصول موردنظر پیدا نشد.</h2>

        <Link to="/products" className="button button-primary">
          بازگشت به محصولات
        </Link>
      </div>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={product.categoryLabel}
        title={product.title}
        description={product.shortDescription}
      />

      <section className="product-detail-section section-space">
        <div className="container">
          <div className="product-detail-grid">
            <div className="product-detail-image">
              <img src={product.image} alt={product.title} />

              <div className="product-detail-image__label">
                PRODUCT / {String(product.id).padStart(2, "0")}
              </div>
            </div>

            <div className="product-detail-content">
              <span className="section-eyebrow">
                PRODUCT OVERVIEW
              </span>

              <h2>{product.title}</h2>

              <p>{product.description}</p>

              <div className="product-detail-actions">
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => downloadProductSheet(product)}
                >
                  دریافت شناسنامه محصول
                  <Download size={17} />
                </button>

                <Link
                  to="/contact"
                  className="button button-outline"
                >
                  استعلام محصول
                  <ArrowUpLeft size={17} />
                </Link>
              </div>
            </div>
          </div>

          <div className="product-detail-columns">
            <div className="detail-panel">
              <div className="detail-panel__heading">
                <FileText size={20} />
                <h3>مشخصات محصول</h3>
              </div>

              <div className="specification-list">
                {product.specifications.map((specification) => (
                  <div key={specification.label}>
                    <span>{specification.label}</span>
                    <strong>{specification.value}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-panel">
              <div className="detail-panel__heading">
                <Check size={20} />
                <h3>ویژگی‌ها</h3>
              </div>

              <div className="detail-feature-list">
                {product.features.map((feature) => (
                  <div key={feature}>
                    <Check size={15} />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="detail-panel detail-panel--wide">
              <div className="detail-panel__heading">
                <MessageCircle size={20} />
                <h3>کاربردهای صنعتی</h3>
              </div>

              <div className="application-tags">
                {product.applications.map((application) => (
                  <span key={application}>
                    {application}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="product-detail-note">
            <strong>یادآوری فنی</strong>

            <p>
              اطلاعات این صفحه برای نمایش ساختار دمو تهیه شده‌اند.
              انتخاب نهایی محصول باید بر اساس دیتاشیت معتبر و شرایط
              واقعی بهره‌برداری انجام شود.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
