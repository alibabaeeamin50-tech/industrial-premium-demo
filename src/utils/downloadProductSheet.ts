
import type { Product } from "../data/products";

export function downloadProductSheet(product: Product) {
  const content = [
    "شناسنامه معرفی محصول",
    "نسخه نمایشی وب‌سایت مهندسی مواد نسوز",
    "",
    `نام محصول: ${product.title}`,
    `گروه محصول: ${product.categoryLabel}`,
    "",
    "شرح محصول:",
    product.description,
    "",
    "ویژگی‌ها:",
    ...product.features.map((feature) => `- ${feature}`),
    "",
    "کاربردها:",
    ...product.applications.map((application) => `- ${application}`),
    "",
    "مشخصات:",
    ...product.specifications.map(
      (specification) =>
        `${specification.label}: ${specification.value}`
    ),
    "",
    "توجه: این اطلاعات نمونه و غیرتعهدآور هستند.",
    "مشخصات فنی نهایی باید از دیتاشیت تأییدشده تولیدکننده دریافت شوند.",
  ].join("\n");

  const blob = new Blob(["\uFEFF", content], {
    type: "text/plain;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = `${product.slug}-technical-sheet.txt`;

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  URL.revokeObjectURL(url);
}
