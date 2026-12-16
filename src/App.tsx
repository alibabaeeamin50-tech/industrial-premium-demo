
import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router";

import SiteLayout from "./components/layout/SiteLayout";
import ScrollToTop from "./components/layout/ScrollToTop";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import ServicesPage from "./pages/ServicesPage";
import IndustriesPage from "./pages/IndustriesPage";
import ProjectsPage from "./pages/ProjectsPage";
import KnowledgePage from "./pages/KnowledgePage";
import ArticlePage from "./pages/ArticlePage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />

      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />

          <Route path="/about" element={<AboutPage />} />

          <Route path="/products" element={<ProductsPage />} />

          <Route
            path="/products/:slug"
            element={<ProductDetailsPage />}
          />

          <Route path="/services" element={<ServicesPage />} />

          <Route path="/industries" element={<IndustriesPage />} />

          <Route path="/projects" element={<ProjectsPage />} />

          <Route path="/knowledge" element={<KnowledgePage />} />

          <Route
            path="/knowledge/:slug"
            element={<ArticlePage />}
          />

          <Route path="/contact" element={<ContactPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
