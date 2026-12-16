
import { ArrowUpLeft } from "lucide-react";
import { Link } from "react-router";

import type { Product } from "../../data/products";

import "./product-card.css";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({
  product,
  index = 0,
}: ProductCardProps) {
  return (
    <article
      className="product-card"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <Link
        to={`/products/${product.slug}`}
        className="product-card__image"
      >
        <img src={product.image} alt={product.title} loading="lazy" />

        <span className="product-card__category">
          {product.categoryLabel}
        </span>

        <span className="product-card__arrow">
          <ArrowUpLeft size={19} />
        </span>
      </Link>

      <div className="product-card__body">
        <span className="product-card__index">
          PRODUCT / {String(product.id).padStart(2, "0")}
        </span>

        <h3>
          <Link to={`/products/${product.slug}`}>
            {product.title}
          </Link>
        </h3>

        <p>{product.shortDescription}</p>

        <Link
          className="product-card__link"
          to={`/products/${product.slug}`}
        >
          مشاهده مشخصات محصول
          <ArrowUpLeft size={16} />
        </Link>
      </div>
    </article>
  );
}
