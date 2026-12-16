
import { useState, type FormEvent } from "react";

import {
  ArrowUpLeft,
  BookOpen,
  Briefcase,
  Factory,
  Home,
  Info,
  Menu,
  Package,
  Search,
  Wrench,
  X,
} from "lucide-react";

import {
  Link,
  NavLink,
  useNavigate,
} from "react-router";

import { imageAssets } from "../../data/imageAssets";

import "./header.css";
import "./navigation-refinement.css";

const navigation = [
  {
    label: "صفحه اصلی",
    to: "/",
    end: true,
    icon: Home,
  },
  {
    label: "درباره ما",
    to: "/about",
    icon: Info,
  },
  {
    label: "محصولات",
    to: "/products",
    icon: Package,
  },
  {
    label: "خدمات مهندسی",
    to: "/services",
    icon: Wrench,
  },
  {
    label: "صنایع هدف",
    to: "/industries",
    icon: Factory,
  },
  {
    label: "پروژه‌ها",
    to: "/projects",
    icon: Briefcase,
  },
  {
    label: "دانش فنی",
    to: "/knowledge",
    icon: BookOpen,
  },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = search.trim();

    if (!value) return;

    navigate(`/products?search=${encodeURIComponent(value)}`);

    setSearchOpen(false);
    setMenuOpen(false);
    setSearch("");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">

      <div className="header-topbar">
        <div className="container header-topbar__inner">

          <span>
            راهکارهای تخصصی مهندسی مواد نسوز
          </span>

          <Link to="/knowledge">
            مرکز دانش فنی
            <ArrowUpLeft size={14} />
          </Link>

        </div>
      </div>

      <div className="header-main-container container">

        <div className="header-main">

          {/* BRAND */}

          <Link
            to="/"
            className="brand-mark"
            aria-label="صفحه اصلی"
            onClick={closeMenu}
          >
            <img
              src={imageAssets.logo}
              alt=""
              className="brand-mark__image"
            />

            <span className="brand-mark__text">
              <strong>مهندسی مواد نسوز</strong>
              <small>REFRACTORY ENGINEERING</small>
            </span>
          </Link>

          {/* NAVIGATION */}

          <nav
            className={`header-nav ${menuOpen ? "is-open" : ""}`}
            aria-label="منوی اصلی"
          >
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end ?? false}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `header-nav__link ${
                      isActive ? "active" : ""
                    }`
                  }
                >
                  <Icon
                    className="header-nav__icon"
                    size={18}
                    strokeWidth={1.7}
                  />

                  <span>{item.label}</span>

                  <span className="header-nav__indicator" />
                </NavLink>
              );
            })}

            <Link
              to="/contact"
              className="header-mobile-contact"
              onClick={closeMenu}
            >
              درخواست مشاوره
              <ArrowUpLeft size={17} />
            </Link>
          </nav>

          {/* ACTIONS */}

          <div className="header-actions">

            <button
              className="header-icon-button"
              type="button"
              aria-label="جست‌وجو"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen(!searchOpen)}
            >
              {searchOpen ? (
                <X size={20} />
              ) : (
                <Search size={20} />
              )}
            </button>

            <Link
              to="/contact"
              className="button button-primary header-cta"
            >
              درخواست مشاوره
              <ArrowUpLeft size={17} />
            </Link>

            <button
              className="header-menu-button"
              type="button"
              aria-label={menuOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <X size={23} />
              ) : (
                <Menu size={23} />
              )}
            </button>

          </div>
        </div>
      </div>

      {/* SEARCH PANEL */}

      {searchOpen && (
        <div className="header-search">

          <form
            onSubmit={handleSearch}
            className="container header-search__form"
          >
            <Search size={20} />

            <input
              autoFocus
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="نام محصول یا گروه محصول را جست‌وجو کنید..."
              aria-label="جست‌وجوی محصولات"
            />

            <button
              type="submit"
              className="button button-primary"
            >
              جست‌وجو
            </button>
          </form>

        </div>
      )}

    </header>
  );
}
