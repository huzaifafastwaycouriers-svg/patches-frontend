"use client";

import { ArrowUp, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const footerData = [
  {
    title: "Pressing Instructions",
    links: [
      {
        title: "Heatpress for Garments",
        link: "pressing-instruction/heatpress-for-garments",
      },
      {
        title: "Heatpress For Hats",
        link: "pressing-instruction/heatpress-for-hats",
      },
      {
        title: "Iron For Garments",
        link: "pressing-instruction/iron-on-garments",
      },
      { title: "Peel and Stick", link: "pressing-instruction/peel-and-stick" },
    ],
  },
  {
    title: "Our Products",
    links: [
      {
        title: "Embroidered",
        link: "patch-type/embroidered",
      },
      {
        title: "Leather",
        link: "patch-type/leather",
      },
      {
        title: "PVC",
        link: "patch-type/pvc",
      },
      {
        title: "Woven",
        link: "patch-type/woven",
      },
      {
        title: "Printed",
        link: "patch-type/printed",
      },
      {
        title: "Chenille",
        link: "patch-type/chenille",
      },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { title: "Privacy Policy", link: "privacy-policy" },
      {
        title: "Terms and Conditions",
        link: "terms-and-conditions",
      },

      {
        title: "Shipping Policy",
        link: "shipping-policy",
      },
      {
        title: "Refund Policy",
        link: "refund-policy",
      },
      {
        title: "Blogs",
        link: "blogs",
      },
    ],
  },
  {
    title: "Help",
    links: [
      { title: "Contact Us", link: "contact-us" },
      { title: "File a Support Ticket", link: "order-issue-form" },
      { title: "FAQs", link: "faq" },
      { title: "Pricing", link: "pricing-calculator" },
    ],
  },
];

const socials = ["𝕏", "f", "in", "◎", "◉", "▶", "◌", "✉"];

export default function Footer() {
  const [open, setOpen] = useState(null);

  return (
    <footer className="bg-black text-white">
      <div className="max-w-[1400px] mx-auto px-7 lg:px-16 py-12">
        {/* Desktop */}

        <div className="hidden md:grid grid-cols-4 gap-20 mt-16">
          {footerData.map((item) => (
            <div key={item.title}>
              <h3 className="font-semibold text-white text-xl mb-6">
                {item.title}
              </h3>

              <ul className="space-y-4">
                {item.links.map((link) => (
                  <li
                    key={link.title}
                    className="text-gray-400 hover:text-white cursor-pointer transition"
                  >
                    <Link
                      href={`/${link.link}`}
                      className="text-inherit"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile */}

        <div className="md:hidden mt-10">
          {footerData.map((section, index) => (
            <div
              key={section.title}
              className="border-t border-gray-700"
            >
              <button
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex justify-between items-center py-6"
              >
                <span className="font-semibold">{section.title}</span>

                <Plus
                  className={`transition ${open === index && "rotate-45"}`}
                />
              </button>

              {open === index && (
                <div className="pb-5 flex flex-col gap-4 text-gray-400">
                  {section.links.map((link) => (
                    <Link
                      key={link.title}
                      href={`/${link.link}`}
                      className="hover:text-white"
                    >
                      {link.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Back to top */}

        <div className="flex justify-center mt-14">
          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="flex items-center gap-2 font-medium"
          >
            Back to top
            <ArrowUp size={18} />
          </button>
        </div>

        {/* Bottom */}

        <div className="mt-14 flex flex-col lg:flex-row justify-between gap-12">
          <div className="max-w-4xl">
            <p className="text-sm leading-7 text-white">
              We are committed to creating high-quality custom patches that
              bring your designs to life. Every patch is carefully crafted with
              attention to detail and quality, ensuring you receive a product
              you can be proud of.
            </p>

            <p className="text-sm mt-6 text-white">
              © 2026, GO Custom Patches. All rights reserved.
            </p>
            <p>For Email : suppor@gocustompatches.com</p>
          </div>

          <div className="flex items-end lg:items-center gap-5 text-xl text-white">
            {socials.map((item, i) => (
              <button
                key={i}
                className="hover:opacity-70 transition"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
