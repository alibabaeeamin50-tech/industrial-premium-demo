
import { Link } from "react-router";

import { ArrowUpLeft, TriangleAlert } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="not-found-page">
      <div className="container">
        <TriangleAlert size={38} />

        <span>ERROR / 404</span>

        <h1>این مسیر پیدا نشد.</h1>

        <p>
          صفحه موردنظر وجود ندارد یا آدرس آن تغییر کرده است.
        </p>

        <Link to="/" className="button button-primary">
          بازگشت به صفحه اصلی
          <ArrowUpLeft size={17} />
        </Link>
      </div>
    </section>
  );
}
