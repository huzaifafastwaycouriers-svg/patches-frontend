"use client";

import { useEffect } from "react";
import AttachmentStyles from "../../components/home/AttachmentStyles";
import CustomerReviews from "../../components/home/CustomerReviews";
import PatchTypes from "../../components/home/PatchTypes";
import CustomerGallery from "../../components/home/CustomerGallery";
import Customization from "../../components/home/Customization";
import FinalCallToAction from "../../components/home/FinalCallToAction";
import FrequentlyAskedQuestions from "../../components/home/FrequentlyAskedQuestions";
import HeroSection from "../../components/home/HeroSection";
import HowItWorks from "../../components/home/HowItWorks";
import Industries from "../../components/home/Industries";
import MainHeader from "../../components/MainHeader";
import QualityControl from "../../components/home/QualityControl";
import QualityPitch from "../../components/home/QualityPitch";
import QualityShowcase from "../../components/home/QualityShowcase";
import SiteFooter from "../../components/SiteFooter";
import TopInformationBar from "../../components/TopInformationBar";
import TrustBenefits from "../../components/home/TrustBenefits";

export default function Page() {
  useEffect(() => {
    const originalScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "smooth";

    const mobileButton = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    const toggleMenu = () => mobileMenu?.classList.toggle("hidden");
    mobileButton?.addEventListener("click", toggleMenu);

    const faqCleanups = [];
    document.querySelectorAll(".faq-trigger").forEach((trigger) => {
      const onClick = () => {
        const item = trigger.closest(".faq-item");
        const content = item?.querySelector(".accordion-content");
        const icon = trigger.querySelector(".icon");
        if (!item || !content || !icon) return;

        const willOpen = content.classList.contains("hidden");
        document.querySelectorAll(".faq-item").forEach((otherItem) => {
          if (otherItem === item) return;
          otherItem.classList.remove("border-red-300");
          otherItem.classList.add("border-slate-200");
          otherItem.querySelector(".accordion-content")?.classList.add("hidden");
          const otherIcon = otherItem.querySelector(".icon");
          if (otherIcon) {
            otherIcon.textContent = "+";
            otherIcon.className = "w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-lg leading-none shrink-0 font-normal icon";
          }
        });

        content.classList.toggle("hidden", !willOpen);
        item.classList.toggle("border-red-300", willOpen);
        item.classList.toggle("border-slate-200", !willOpen);
        icon.textContent = willOpen ? "−" : "+";
        icon.className = willOpen
          ? "w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center text-lg leading-none shrink-0 font-normal icon"
          : "w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-lg leading-none shrink-0 font-normal icon";
      };
      trigger.addEventListener("click", onClick);
      faqCleanups.push(() => trigger.removeEventListener("click", onClick));
    });

    return () => {
      document.documentElement.style.scrollBehavior = originalScrollBehavior;
      mobileButton?.removeEventListener("click", toggleMenu);
      faqCleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <div className="antialiased overflow-x-hidden bg-[#FAFAFB] text-[#111315] selection:bg-red-500 selection:text-white font-home">
      
      <main>
        <HeroSection />
        <TrustBenefits />
        <PatchTypes />
        <QualityPitch />
        <QualityShowcase />
        <AttachmentStyles />
        <HowItWorks />
        <Industries />
        <Customization />
        <QualityControl />
        <CustomerGallery />
        <CustomerReviews />
        <FrequentlyAskedQuestions />
        <FinalCallToAction />
      </main>
    </div>
  );
}
