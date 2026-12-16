
import {  useState } from "react";
import { Search, SlidersHorizontal, PackageSearch } from "lucide-react";

import { useSearchParams } from "react-router";

import PageHero from "../components/common/PageHero";
import ProductCard from "../components/common/ProductCard";

import {
  products,
  productCategories,
} from "../data/products";

import "../styles/catalog.css";
import "../styles/catalog-refinement.css";

import "../styles/pages.css";
import "../styles/catalog.css";

export default function ProductsPage() {
  const [searchParams] = useSearchParams();

  const [query, setQuery] = useState(
    searchParams.get("search") ?? ""
  );

  const [category, setCategory] = useState("all");

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      category === "all" || product.category === category;

    const normalizedQuery = query.trim().toLowerCase();

    const matchesQuery =
      !normalizedQuery ||
      product.title.toLowerCase().includes(normalizedQuery) ||
      product.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      product.shortDescription.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  return (
    <>
      <PageHero
        eyebrow="PRODUCT COLLECTION"
        title="محصولات و مواد نسوز"
        description="آشنایی با خانواده محصولات نسوز، عایق‌های حرارتی و کاربردهای تخصصی آن‌ها."
      />

      <section className="catalog-section section-space">
        <div className="container">
          <div className="catalog-toolbar">
            <div className="catalog-toolbar__title">
              <span>
                <SlidersHorizontal size={19} />
              </span>

              <div>
                <strong>فهرست محصولات</strong>
                <small>
                  {filteredProducts.length} محصول در این فهرست
                </small>
              </div>
            </div>

            <label className="catalog-search">
              <Search size={18} />

              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جست‌وجوی نام یا گروه محصول..."
                aria-label="جست‌وجوی محصولات"
              />
            </label>
          </div>

          <div className="catalog-categories">
            {productCategories.map((item) => (
              <button
                type="button"
                key={item.id}
                className={
                  category === item.id
                    ? "catalog-category active"
                    : "catalog-category"
                }
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  product={product}
                  index={index}
                  key={product.id}
                />
              ))}
            </div>
          ) : (
            <div className="catalog-empty">
              <PackageSearch size={42} />

              <h3>محصولی پیدا نشد</h3>

              <p>
                عبارت جست‌وجو یا دسته‌بندی انتخابی را تغییر دهید.
              </p>

              <button
                type="button"
                className="button button-outline"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
              >
                پاک کردن فیلترها
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
