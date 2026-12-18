"use client";

import { categories } from "../../mock-data/navbar-data";
import Footer from "../../shared/components/Footer";
import TopInformationBar from '@/src/components/TopInformationBar'
import MainHeader from '@/src/components/MainHeader'
import SiteFooter from '@/src/components/SiteFooter'

import NavbarDropDown from "../../shared/components/NavbarDropDown";
import { usePathname } from "next/navigation";
export default function WebsiteLayout({ children }) {
  const categories_ = categories;
  const pathname = usePathname();
  const isShowcaseHome = pathname === "/";
  return (
    <div>
      <main>
        <TopInformationBar />
        <MainHeader/>
        <div>{children}</div>
        <SiteFooter/>
      </main>
    </div>
  );
}
