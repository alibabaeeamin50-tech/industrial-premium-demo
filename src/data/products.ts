import { imageAssets } from "./imageAssets";
export type ProductCategory =
  | "brick"
  | "castable"
  | "fiber"
  | "mortar"
  | "precast"
  | "board";

export interface Product {
  id: number;
  slug: string;
  title: string;
  category: ProductCategory;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  image: string;
  features: string[];
  applications: string[];
  specifications: {
    label: string;
    value: string;
  }[];
}

export const products: Product[] = [
  {
    id: 1,
    slug: "refractory-bricks",
    title: "آجرهای نسوز صنعتی",
    category: "brick",
    categoryLabel: "آجر نسوز",

    shortDescription:
      "محصولات نسوز برای پوشش داخلی کوره‌ها و تجهیزات حرارتی.",

    description:
      "آجرهای نسوز از مصالح اصلی در ساخت و نگهداری جداره‌های حرارتی هستند. انتخاب نوع مناسب آن‌ها به شرایط کاری، ترکیب شیمیایی محیط، دمای فرایند و شوک‌های حرارتی بستگی دارد.",

    image:
      imageAssets.refractoryBricks,

    features: [
      "پایداری حرارتی متناسب با گرید محصول",
      "مقاومت در برابر شرایط کاری کوره",
      "امکان انتخاب بر اساس محیط شیمیایی",
      "تنوع در ابعاد و مشخصات فنی",
    ],

    applications: [
      "کوره‌های صنایع فولاد",
      "صنایع سیمان",
      "کوره‌های صنعتی",
      "صنایع فلزات غیرآهنی",
    ],

    specifications: [
      { label: "گروه محصول", value: "آجرهای نسوز" },
      { label: "ساختار", value: "متراکم یا عایق" },
      { label: "کاربرد", value: "پوشش حرارتی" },
      { label: "گرید", value: "متناسب با نیاز پروژه" },
    ],
  },

  {
    id: 2,
    slug: "refractory-castables",
    title: "جرم‌های ریختنی نسوز",
    category: "castable",
    categoryLabel: "جرم نسوز",

    shortDescription:
      "ترکیبات نسوز مناسب برای اجرای پوشش‌های یکپارچه حرارتی.",

    description:
      "جرم‌های ریختنی نسوز برای ایجاد پوشش‌های یکپارچه در تجهیزات صنعتی استفاده می‌شوند. انتخاب فرمولاسیون به شرایط فرایندی، روش نصب و الزامات مکانیکی وابسته است.",

    image:
      imageAssets.industrialCastables,

    features: [
      "قابلیت اجرای یکپارچه",
      "تنوع در فرمولاسیون",
      "امکان استفاده در اشکال پیچیده",
      "قابل انتخاب بر اساس روش نصب",
    ],

    applications: [
      "پوشش داخلی کوره‌ها",
      "کانال‌های حرارتی",
      "تجهیزات ریخته‌گری",
      "صنایع فولاد و سیمان",
    ],

    specifications: [
      { label: "گروه محصول", value: "جرم ریختنی" },
      { label: "روش اجرا", value: "ریخته‌گری یا کوبشی" },
      { label: "ساختار", value: "بسته به فرمولاسیون" },
      { label: "کاربرد", value: "پوشش نسوز یکپارچه" },
    ],
  },

  {
    id: 3,
    slug: "ceramic-fiber",
    title: "الیاف سرامیکی",
    category: "fiber",
    categoryLabel: "الیاف سرامیکی",

    shortDescription:
      "راهکارهای عایق‌کاری سبک برای تجهیزات و فرایندهای حرارتی.",

    description:
      "الیاف سرامیکی در ساخت سامانه‌های عایق حرارتی سبک استفاده می‌شوند. انتخاب محصول مناسب به دمای کارکرد، شرایط محیطی و شکل اجرای عایق بستگی دارد.",

    image:
      	imageAssets.ceramicFiber,

    features: [
      "وزن حجمی پایین",
      "قابلیت شکل‌دهی و برش",
      "کاربرد در عایق‌کاری حرارتی",
      "تنوع در فرم‌های عرضه",
    ],

    applications: [
      "عایق‌کاری کوره‌ها",
      "لوله‌ها و کانال‌های حرارتی",
      "تجهیزات حرارتی صنعتی",
      "درزهای انبساطی",
    ],

    specifications: [
      { label: "گروه محصول", value: "الیاف سرامیکی" },
      { label: "فرم عرضه", value: "پتو، کاغذ و ماژول" },
      { label: "ویژگی", value: "عایق سبک" },
      { label: "انتخاب", value: "متناسب با دمای فرایند" },
    ],
  },

  {
    id: 4,
    slug: "refractory-mortar",
    title: "ملات‌های نسوز",
    category: "mortar",
    categoryLabel: "ملات نسوز",

    shortDescription:
      "ترکیبات اتصال‌دهنده تخصصی برای اجرای آجرچینی نسوز.",

    description:
      "ملات نسوز برای اتصال و اجرای اجزای بنایی نسوز به کار می‌رود. سازگاری ملات با نوع آجر، شرایط نصب و شرایط بهره‌برداری اهمیت بالایی دارد.",

    image:
    imageAssets.refractoryMortar,

    features: [
      "سازگاری با مصالح منتخب",
      "قابلیت اجرای بندهای نسوز",
      "تنوع در ترکیب و روش اجرا",
      "مناسب پروژه‌های نسوزکاری",
    ],

    applications: [
      "آجرچینی کوره",
      "تعمیرات نسوز",
      "پوشش تجهیزات حرارتی",
      "ساخت سازه‌های نسوز",
    ],

    specifications: [
      { label: "گروه محصول", value: "ملات نسوز" },
      { label: "روش اجرا", value: "متناسب با نوع محصول" },
      { label: "کاربرد", value: "اتصال مصالح نسوز" },
      { label: "سازگاری", value: "بر اساس نوع آجر" },
    ],
  },

  {
    id: 5,
    slug: "precast-refractories",
    title: "قطعات پیش‌ساخته نسوز",
    category: "precast",
    categoryLabel: "قطعات پیش‌ساخته",

    shortDescription:
      "اجزای مهندسی‌شده برای نصب در تجهیزات و ساختارهای حرارتی.",

    description:
      "قطعات پیش‌ساخته نسوز در پروژه‌هایی کاربرد دارند که کنترل ابعاد، تکرارپذیری ساخت و سرعت نصب از اهمیت ویژه‌ای برخوردار است.",

    image:
      imageAssets.precastRefractories,

    features: [
      "تولید با هندسه مشخص",
      "امکان طراحی اختصاصی",
      "کنترل ابعاد در فرایند ساخت",
      "قابلیت نصب در مجموعه تجهیزات",
    ],

    applications: [
      "تجهیزات ریخته‌گری",
      "کوره‌های صنعتی",
      "مجاری انتقال مذاب",
      "تجهیزات صنایع سنگین",
    ],

    specifications: [
      { label: "گروه محصول", value: "قطعات پیش‌ساخته" },
      { label: "شکل", value: "بر اساس نقشه پروژه" },
      { label: "روش نصب", value: "متناسب با طراحی" },
      { label: "کاربرد", value: "تجهیزات حرارتی" },
    ],
  },

  {
    id: 6,
    slug: "insulation-boards",
    title: "تخته‌های عایق حرارتی",
    category: "board",
    categoryLabel: "عایق حرارتی",

    shortDescription:
      "تخته‌های عایق برای کاهش انتقال حرارت در تجهیزات صنعتی.",

    description:
      "تخته‌های عایق حرارتی در ساختارهای چندلایه و سامانه‌های عایق‌کاری کاربرد دارند. انتخاب نوع محصول بر اساس دما، بار مکانیکی و شرایط محیطی انجام می‌شود.",

    image:
      imageAssets.insulationBoards,

    features: [
      "ساختار عایق",
      "قابلیت برش و نصب",
      "وزن و ضخامت متنوع",
      "مناسب ساختارهای چندلایه",
    ],

    applications: [
      "عایق‌کاری کوره",
      "پوشش تجهیزات حرارتی",
      "صنایع فلزی",
      "سامانه‌های کنترل حرارت",
    ],

    specifications: [
      { label: "گروه محصول", value: "تخته عایق" },
      { label: "فرم عرضه", value: "ورق و تخته" },
      { label: "کاربرد", value: "عایق حرارتی" },
      { label: "ضخامت", value: "بر اساس مدل محصول" },
    ],
  },
];

export const productCategories = [
  { id: "all", label: "همه محصولات" },
  { id: "brick", label: "آجر نسوز" },
  { id: "castable", label: "جرم نسوز" },
  { id: "fiber", label: "الیاف سرامیکی" },
  { id: "mortar", label: "ملات نسوز" },
  { id: "precast", label: "قطعات پیش‌ساخته" },
  { id: "board", label: "عایق حرارتی" },
] as const;

