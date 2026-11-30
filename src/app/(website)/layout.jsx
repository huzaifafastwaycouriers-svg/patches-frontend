"use client";

import { categories } from "../../mock-data/navbar-data";
import Footer from "../../shared/components/Footer";
import NavbarDropDown from "../../shared/components/NavbarDropDown";
export default function WebsiteLayout({ children }) {
  const categories_ = categories;
  return (
    <div>
      <main>
        <NavbarDropDown categories={categories_} />
        <div>{children}</div>
        <Footer />
      </main>
    </div>
  );
}
