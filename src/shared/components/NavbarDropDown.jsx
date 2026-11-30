"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingCart,
  UserRound,
  X,
} from "lucide-react";
import CustomButton from "./CustomButton";
import { useRouter } from "next/navigation";

export default function NavbarDropDown() {
  const pages = [
    {
      title: "Patch type",
      subPages: [
        {
          title: "Embroidered",
          url: "/patch-type/embroidered",
        },
        {
          title: "Leather",
          url: "/patch-type/leather",
        },
        {
          title: "PVC",
          url: "/patch-type/pvc",
        },
        {
          title: "Woven",
          url: "/patch-type/woven",
        },
        {
          title: "Printed",
          url: "/patch-type/printed",
        },
        {
          title: "Chenille",
          url: "/patch-type/chenille",
        },
      ],
    },
    {
      title: "How It works",
      url: "/how-it-works",
    },
    { title: "Application", url: "/application" },
    { title: "Gallery", url: "/gallery" },

    { title: "Pricing", url: "/pricing-calculator" },
    { title: "About Us", url: "/about-us" },
  ];
  const [active, setActive] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const router = useRouter();

  return (
    <div className="sticky top-0 z-50 w-full bg-white shadow-md">
      <nav className="relative m-auto max-w-[1440px] px-0 sm:px-4 md:px-6">
        <div className="flex min-h-[76px] items-center gap-2 sm:gap-4 lg:min-h-[92px] lg:gap-5">
          <button
            type="button"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((isOpen) => !isOpen)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-gray-200 text-gray-700 lg:hidden"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <button
            type="button"
            onClick={() => router.push("/")}
            aria-label="Go to home page"
            className="shrink-0 cursor-pointer"
          >
            <Image
              src="/images/logo.png"
              alt="go custom Patches"
              width={170}
              height={78}
              className="h-[62px] w-[136px] object-contain sm:h-[70px] sm:w-[154px] lg:h-[78px] lg:w-[170px]"
              priority
            />
          </button>

          <label className="hidden h-11 min-w-0 max-w-[360px] flex-1 items-center gap-3 rounded-xl border border-gray-300 px-3 text-gray-400 shadow-sm md:flex">
            <Search
              size={19}
              aria-hidden="true"
            />
            <input
              type="search"
              placeholder="Search Patch Styles & Blank Apparel"
              aria-label="Search Patch Styles and Blank Apparel"
              className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />
          </label>

          <a
            href="551 321 5893"
            className="ml-auto hidden shrink-0 text-center text-sm font-semibold tracking-wide text-gray-900 lg:block"
          >
            <span className="mb-1 block text-[10px] font-bold text-[#FF5001]">
              ● TALK TO US
            </span>
            551 321 5893
          </a>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => router.push("/user/sign-up")}
              className="px-2 text-sm font-semibold text-gray-700 transition hover:text-emerald-600"
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => router.push("/user/login")}
              className="flex h-11 items-center gap-2 rounded-xl border border-gray-300 px-3 text-left transition hover:border-emerald-500"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF5001] text-white">
                <UserRound size={17} />
              </span>
              <span>
                <span className="block text-[9px] font-bold uppercase tracking-wide text-gray-400">
                  Members Area
                </span>
                <span className="block text-sm font-semibold leading-none text-gray-900">
                  Sign In
                </span>
              </span>
            </button>
            {/* <button
              type="button"
              aria-label="Shopping cart"
              className="ml-2 p-2 text-gray-900 transition hover:text-emerald-600"
            >
              <ShoppingCart size={22} />
            </button> */}
          </div>
        </div>

        <div className="hidden items-center justify-center gap-8 border-t border-gray-100 lg:flex">
          {pages.map((page) =>
            page.subPages?.length ? (
              <div
                key={page.title}
                className="relative"
                onMouseEnter={() => setActive(page.title)}
                onMouseLeave={() => setActive(null)}
              >
                <button
                  type="button"
                  aria-expanded={active === page.title}
                  onClick={() =>
                    setActive((current) =>
                      current === page.title ? null : page.title,
                    )
                  }
                  className={`flex h-14 items-center gap-1 border-b-2 text-sm font-medium transition-colors ${
                    active === page.title
                      ? "border-green-600 text-black"
                      : "border-transparent hover:border-green-600"
                  }`}
                >
                  {page.title}
                  <ChevronDown size={14} />
                </button>

                {active === page.title && (
                  <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 rounded-lg border border-gray-200 bg-white p-3 shadow-xl">
                    <div className="flex w-max max-w-[calc(100vw-2rem)] flex-nowrap gap-2 overflow-x-auto">
                      {page.subPages.map((subPage) => (
                        <Link
                          key={subPage.url}
                          href={subPage.url}
                          className="shrink-0 whitespace-nowrap rounded px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 hover:text-green-700"
                        >
                          {subPage.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={page.url}
                href={page.url}
                className="flex h-14 items-center border-b-2 border-transparent text-sm font-medium capitalize transition hover:border-green-600"
              >
                {page.title}
              </Link>
            ),
          )}
        </div>
      </nav>
      {mobileOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-3 shadow-lg lg:hidden">
          <div className="flex flex-col">
            <label className="mb-3 flex h-11 items-center gap-3 rounded-xl border border-gray-300 px-3 text-gray-400 shadow-sm md:hidden">
              <Search
                size={19}
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Search Patch Styles & Blank Apparel"
                aria-label="Search Patch Styles and Blank Apparel"
                className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
              />
            </label>
            <a
              href="tel:03222604809"
              className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-900 md:mb-4"
            >
              <span className="text-emerald-500">●</span>
              551 321 5893
            </a>
            {pages.map((page) => (
              <div
                key={page.title}
                className="border-b border-gray-100 last:border-0"
              >
                {page.subPages?.length ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={active === page.title}
                      onClick={() =>
                        setActive((current) =>
                          current === page.title ? null : page.title,
                        )
                      }
                      className="flex min-h-12 w-full items-center justify-between py-3 text-left text-sm font-medium"
                    >
                      {page.title}
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${
                          active === page.title ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {active === page.title && (
                      <div className="flex flex-col pb-3 pl-3">
                        {page.subPages.map((subPage) => (
                          <Link
                            key={subPage.url}
                            href={subPage.url}
                            onClick={() => setMobileOpen(false)}
                            className="py-2 text-sm text-gray-600"
                          >
                            {subPage.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={page.url}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 text-sm font-medium capitalize"
                  >
                    {page.title}
                  </Link>
                )}
              </div>
            ))}
            <div className="flex gap-3 pt-4">
              <CustomButton
                variant="ghost"
                onClick={() => router.push("/user/sign-up")}
              >
                Sign Up
              </CustomButton>
              <CustomButton
                variant="rounded"
                onClick={() => router.push("/user/login")}
              >
                Log in
              </CustomButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
