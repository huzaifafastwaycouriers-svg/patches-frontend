"use client";
import { useRouter } from "next/navigation";
import "react-accessible-accordion/dist/fancy-example.css";
import FAQComponent from "../../../shared/components/FAQComponent.jsx";
import { useEffect, useState } from "react";
import { api } from "@/src/lib/api";
import toast from "react-hot-toast";
// const productFaqs = [
//   {
//     q: "What are custom patches?",
//     a: "Custom patches are personalized designs created through embroidery, weaving, or printing to showcase logos, messages, or unique artwork. They can be applied to clothing, hats, bags, and other accessories. Businesses, military units, sports teams, schools, clubs, and law enforcement commonly use custom patches for branding, identification, and representation.",
//   },
//   {
//     q: "How does pricing work?",
//     a: "Pricing is calculated automatically based on the selected patch style, size, quantity, and customization options. There are no artwork or setup fees, and larger quantities receive significant bulk discounts, helping you save more as you order more.",
//   },
//   {
//     q: "What backing options are available?",
//     a: "We offer a variety of backing options, including Iron-On, Heat Press, Adhesive, Sew-On, Safety Pin, Velcro (Hook & Loop), and Magnetic backing. The best option depends on how and where you plan to use your patches.",
//   },
//   {
//     q: "How do I order patches?",
//     a: "Ordering is simple. Choose your preferred patch type, size, shape, border, and backing option, then upload your artwork and provide any additional instructions. Our team will review your design before production begins.",
//   },
//   {
//     q: "Can I create my own design?",
//     a: "Yes. You can upload your own design during the ordering process. Vector files provide the best quality, while raster images should be at least 300 DPI. If you don't have a design, our design team can help turn your idea into a custom patch.",
//   },
//   {
//     q: "Are patches washable?",
//     a: "Yes, our patches are washable when properly applied. For the best durability, wash garments inside out using cold or lukewarm water on a gentle cycle. Avoid bleach and fabric softeners. With proper care, patches can withstand many wash cycles.",
//   },
//   {
//     q: "Is there a minimum order quantity?",
//     a: "Yes. Our minimum order quantity is 10 patches. Bulk pricing is available, with larger orders receiving greater discounts.",
//   },
//   {
//     q: "How fast can I get my order?",
//     a: "Production and shipping times depend on the patch type and shipping option selected. Rush production is available for select patch styles, while standard production and shipping typically take 9–12 business days.",
//   },
//   {
//     q: "Do you offer a sample pack?",
//     a: "Yes. We offer sample packs that allow you to explore different patch styles and materials before placing a larger order. You can also purchase individual samples based on your preferences.",
//   },
// ];

export default function page() {
  const [loading, setLoading] = useState(false);
  const [productFaq, setProductFaq] = useState(null);
  const router = useRouter();
  const getFaqs = async () => {
    try {
      setLoading(true);
      const response = await api.get(`api/v1/cms/home-page?sectionType=faqs`);
      setProductFaq(response?.data[0]?.data?.items);
    } catch (err) {
      toast.error("Error fetching faqs:", err);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getFaqs();
  }, []);
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_right,#dbeafe_0%,#f8fafc_35%,#eef2ff_100%)]">
      {/* Header Section */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h1 className="text-xl md:text-4xl font-bold md:text-5xl">FAQs</h1>

          <p className="mt-2 md:mt-5 max-w-3xl text-sm md:text-lg leading-4 md:leading-8 text-gray-300">
            Have questions about our products or services? Browse through our
            frequently asked questions to find answers and helpful information.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-white border border-gray-200 rounded-lg p-8 shadow-sm">
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Product Information</h2>

              {productFaq && <FAQComponent data={productFaq} />}
            </div>
          </div>

          <div className="space-y-8">
            {/* Contact Information */}
            <div className="space-y-8">
              {/* FAQ Link */}
              <div className="bg-black text-white rounded-lg p-6">
                <h3 className="text-base md:text-lg font-semibold mb-3">
                  Contact Us
                </h3>
                <p className="text-sm md:text-base text-gray-300 mb-4">
                  If you have more questions, we're here to help!
                </p>
                <button
                  onClick={() => router.push("/contact-us")}
                  className="bg-white text-black px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </div>
            </div>
            {/* Support Information */}
            <div className="space-y-8">
              <div className="bg-black text-white rounded-lg p-6">
                <h3 className="text-base md:text-lg font-semibold mb-3">
                  Support
                </h3>
                <p className="text-sm md:text-base text-gray-300 mb-4">
                  If you have any complaint regarding your order.
                </p>
                <button
                  onClick={() => router.push("/contact-us")}
                  className="bg-white text-black px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  File a Complaint
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
