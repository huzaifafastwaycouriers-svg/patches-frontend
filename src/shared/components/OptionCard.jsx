// components/OptionCard.jsx
import Image from "next/image";
import Link from "next/link";
import { CgArrowTopRight } from "react-icons/cg";

export default function OptionCard({ data, optionNumber }) {
  return (
    <div className="w-full rounded-xl border border-gray-200/80 bg-white shadow-sm  p-2 md:p-8 ">
      <div className="w-full h-[300px] md:h-[400px] relative mb-4">
        <Image
          src={data?.image}
          alt="woven"
          fill
          className="object-cover rounded-lg"
        />
      </div>
      {/* Top Header Row */}
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-md bg-gray-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-700">
          {"Option " + optionNumber}
        </span>
        <span className="text-sm font-semibold text-rose-500">
          {/* {data.category} */}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-1 md:mt-6 text-lg md:text-2xl font-black tracking-tight text-gray-900 ">
        {data.title}
      </h3>

      {/* Description */}
      <p className="mt-1 md:mt-3 text-[12px] md:text-sm leading-relaxed text-gray-600 ">
        {data.shortDescription || data.description}
      </p>

      {/* Feature Bullet Points */}
      <ul className="mt-1 md:mt-3 space-y-2.5 border-t border-gray-100 pt-6">
        {data.options?.map((feature, idx) => (
          <li
            key={idx}
            className="text-[12px] md:text-[16px] flex items-center gap-2.5 text-sm text-gray-600"
          >
            {/* Red Checkmark Icon */}
            <CgArrowTopRight color="red" />

            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* Bottom Footer Row */}
      <div className="mt-2 md:mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-6">
        <span className="text-xs text-gray-500 sm:text-sm">
          {data.footerNote}
        </span>

        <Link
          href={"#"}
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-rose-500 transition-colors hover:text-rose-600"
        >
          {data.actionText}
          <span className="transition-transform group-hover:translate-x-1">
            &rarr;
          </span>
        </Link>
      </div>
    </div>
  );
}
