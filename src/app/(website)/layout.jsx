"use client";

import { categories } from "../../mock-data/navbar-data";
import Footer from "../../shared/components/Footer";
import TopInformationBar from '@/src/components/TopInformationBar'
import MainHeader from '@/src/components/MainHeader'
import SiteFooter from '@/src/components/SiteFooter'

import NavbarDropDown from "../../shared/components/NavbarDropDown";
import { usePathname } from "next/navigation";
export default function WebsiteLayout({ children }) {
  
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
