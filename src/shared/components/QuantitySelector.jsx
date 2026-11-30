"use client";

import { useState } from "react";

const TIER_OPTIONS = [
  { id: 25, label: "25 pcs", price: "$4.85 / ea" },
  { id: 50, label: "50 pcs", price: "$3.40 / ea" },
  { id: 100, label: "100 pcs", price: "$2.15 / ea", isPopular: true },
  { id: 250, label: "250 pcs", price: "$1.65 / ea" },
  { id: 500, label: "500 pcs", price: "$1.25 / ea" },
  { id: 1000, label: "1,000 pcs", price: "$0.95 / ea" },
  { id: 2500, label: "2,500 pcs", price: "$0.75 / ea" },
];

export default function QuantitySelector({ onSelect }) {
  const [selectedId, setSelectedId] = useState(100);
  const [customQty, setCustomQty] = useState("");

  const handleSelectTier = (tier) => {
    setSelectedId(tier.id);
    setCustomQty("");
    onSelect?.({ type: "preset", value: tier.id, price: tier.price });
  };

  const handleCustomChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setCustomQty(value);
    setSelectedId("custom");
    onSelect?.({ type: "custom", value: Number(value) || 0 });
  };

  return (
    <div className="w-full bg-white p-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {TIER_OPTIONS.map((tier) => {
          const isSelected = selectedId === tier.id;

          return (
            <div
              key={tier.id}
              className="relative flex"
            >
              {/* Popular Badge */}
              {tier.isPopular && (
                <span className="absolute -top-2.5 right-4 z-10 rounded bg-[#d32f2f] px-2 py-0.5 text-[9px] font-bold tracking-wider text-white uppercase select-none">
                  POPULAR
                </span>
              )}

              {/* Tier Card Button */}
              <button
                type="button"
                onClick={() => handleSelectTier(tier)}
                className={`group relative flex w-full flex-col justify-center rounded border p-3 text-left transition-all ${
                  isSelected
                    ? "border-2 border-[#d32f2f] bg-white shadow-xs"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50/50"
                }`}
              >
                <span className="text-sm font-bold text-gray-900 leading-tight">
                  {tier.label}
                </span>
                <span
                  className={`mt-1 text-xs font-semibold ${
                    isSelected ? "text-[#d32f2f]" : "text-gray-500"
                  }`}
                >
                  {tier.price}
                </span>
              </button>
            </div>
          );
        })}

        {/* Custom Quantity Input Card */}
        <div
          className={`relative flex flex-col justify-center rounded border p-2.5 transition-all ${
            selectedId === "custom"
              ? "border-2 border-[#d32f2f] bg-white"
              : "border-gray-200 bg-gray-50/60"
          }`}
        >
          <label
            htmlFor="custom-qty"
            className="mb-1 text-[11px] font-semibold text-gray-500 uppercase tracking-tight"
          >
            CUSTOM QTY
          </label>
          <input
            id="custom-qty"
            type="text"
            inputMode="numeric"
            value={customQty}
            onChange={handleCustomChange}
            onFocus={() => setSelectedId("custom")}
            placeholder="e.g. 350"
            className="w-full rounded border border-gray-200 bg-white px-2.5 py-1 text-sm text-gray-800 placeholder-gray-400 outline-none transition focus:border-gray-400 focus:ring-0"
          />
        </div>
      </div>
    </div>
  );
}
