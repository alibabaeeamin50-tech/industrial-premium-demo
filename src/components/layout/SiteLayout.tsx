
import { Outlet } from "react-router";

import Header from "./Header";
import Footer from "./Footer";

export default function SiteLayout() {
  return (
    <>
      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
