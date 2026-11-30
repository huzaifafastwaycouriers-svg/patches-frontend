"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type Category = {
  href: string;
  label: string;
};

interface PopularCategoriesProps {
  categories: Category[];
  defaultCategory?: string;
  onChange?: (category: Category) => void;
}

export default function TabsDisplay({
  categories,
  defaultCategory,
  onChange,
}: PopularCategoriesProps) {
  const [selected, setSelected] = useState(
    defaultCategory || categories[0]?.href,
  );

  const handleChange = (href: string) => {
    setSelected(href);

    const category = categories.find((item) => item.href === href);

    if (category && onChange) {
      onChange(category);
    }
  };

  return (
    <div className="flex items-center justify-between gap-4">
      {/* Desktop */}
      <div className="hidden md:flex items-center gap-3 overflow-x-auto scrollbar-hide">
        <span className="font-semibold whitespace-nowrap text-gray-900">
          Popular:
        </span>

        {categories.map((item) => (
          <button
            key={item.href}
            onClick={() => handleChange(item.href)}
            className={`whitespace-nowrap rounded-full border px-5 py-2 text-sm transition-all duration-200
              ${
                selected === item.href
                  ? "border-black bg-black text-white"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-400"
              }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Mobile */}
      <div className="relative w-full md:hidden">
        <select
          value={selected}
          onChange={(e) => handleChange(e.target.value)}
          className="w-full appearance-none rounded-full border border-gray-300 bg-white px-4 py-3 pr-10 text-sm outline-none"
        >
          {categories.map((item) => (
            <option
              key={item.href}
              value={item.href}
            >
              {item.label}
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
        />
      </div>
    </div>
  );
}
