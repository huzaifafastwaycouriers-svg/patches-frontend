"use client";
import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";

const SelectableBoxSection = ({
  title,
  field,
  options = [],
  filters,
  toggleMultiSelect,
}) => (
  <div>
    <h3 className="font-semibold mb-4 text-black">{title}</h3>

    <div className="flex flex-wrap gap-3">
      {(options || []).map((option) => {
        const isSelected = filters[field].includes(option.value);

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => toggleMultiSelect(field, option.value)}
            className={`
                px-4 py-2 rounded-md border transition text-sm capitalize
                ${
                  isSelected
                    ? "bg-black text-white border-black"
                    : "bg-white text-black border-black hover:bg-black hover:text-white"
                }
              `}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  </div>
);

const FilterContent = ({
  filters,
  setFilters,
  toggleMultiSelect,
  handleApply,
  handleReset,
  maxPriceLimit,
  categoryOptions,
}) => (
  <div className="space-y-8">
    {/* Price */}
    <div>
      <h3 className="font-semibold mb-4 text-black">Price Range</h3>
      <div className="flex gap-3">
        <input
          type="number"
          placeholder="Min"
          value={filters.minPrice}
          min={0}
          max={maxPriceLimit}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              minPrice: e.target.value,
            }))
          }
          className="w-full border border-black rounded-md px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-black"
        />
        <input
          type="number"
          placeholder="Max"
          value={filters.maxPrice}
          min={0}
          max={maxPriceLimit}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              maxPrice: e.target.value,
            }))
          }
          className="w-full border border-black rounded-md px-3 py-2 text-black focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>
    </div>

    {/* Gender (still checkboxes) */}
    <div>
      <h3 className="font-semibold mb-4 text-black">Gender</h3>
      <div className="space-y-3">
        {["male", "female", "unisex"].map((option) => (
          <label
            key={option}
            className="flex items-center gap-3 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={filters.gender.includes(option)}
              onChange={() => toggleMultiSelect("gender", option)}
              className="accent-black w-4 h-4"
            />
            <span className="capitalize text-black">{option}</span>
          </label>
        ))}
      </div>
    </div>
    {/* Tags (still checkboxes) */}
    <div>
      <h3 className="font-semibold mb-4 text-black">Tags</h3>
      <div className="space-y-3">
        {["new", "featured", "sale"].map((option) => (
          <label
            key={option}
            className="flex items-center gap-3 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={filters.tags.includes(option)}
              onChange={() => toggleMultiSelect("tags", option)}
              className="accent-black w-4 h-4"
            />
            <span className="capitalize text-black">{option}</span>
          </label>
        ))}
      </div>
    </div>

    {/* Category (Selectable Boxes) */}
    <SelectableBoxSection
      title="Category"
      field="category"
      filters={filters}
      toggleMultiSelect={toggleMultiSelect}
      options={categoryOptions}
      // options={[
      //   { label: "Stainless Steel", value: "stainlessSteel" },
      //   { label: "Leather", value: "leather" },
      //   { label: "Rubber", value: "rubber" },
      // ]}
    />

    {/* Buttons */}
    <div className="flex gap-3 pt-4">
      <button
        onClick={handleApply}
        className="flex-1 bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
      >
        Apply
      </button>

      <button
        onClick={handleReset}
        className="flex-1 border border-black text-black py-2 rounded-md hover:bg-black hover:text-white transition"
      >
        Reset
      </button>
    </div>
  </div>
);

export default function ProductFilter({
  onApply,
  onReset,
  maxPriceLimit = 100000,
  categoryOptions = [],
}) {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const [filters, setFilters] = useState({
    minPrice: "",
    maxPrice: "",
    gender: [],
    category: [],
    tags: [],
  });

  const toggleMultiSelect = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value],
    }));
  };

  const handleApply = () => {
    onApply && onApply(filters);
    setIsMobileOpen(false);
  };

  const handleReset = () => {
    const resetValues = {
      minPrice: "",
      maxPrice: "",
      gender: [],
      category: [],
      tags: [],
    };
    setFilters(resetValues);
    onReset && onReset(resetValues);
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-72">
        <div className=" p-6 rounded-xl bg-white">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex justify-between items-center w-full mb-6"
          >
            <span className="text-lg font-semibold text-black">Filters</span>
            <SlidersHorizontal size={18} />
          </button>

          {isOpen && (
            <FilterContent
              filters={filters}
              setFilters={setFilters}
              toggleMultiSelect={toggleMultiSelect}
              handleApply={handleApply}
              handleReset={handleReset}
              maxPriceLimit={maxPriceLimit}
              categoryOptions={categoryOptions}
            />
          )}
        </div>
      </div>

      {/* Mobile Button */}
      <div className="lg:hidden">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="flex items-center gap-2 border border-black px-4 py-2 rounded-md"
        >
          <SlidersHorizontal size={16} />
          Filters
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Transparent clickable backdrop */}
          <div
            className="flex-1"
            onClick={() => setIsMobileOpen(false)}
          />

          {/* Right-side drawer */}
          <div className="h-full w-80 max-w-full bg-white p-6 shadow-lg overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold">Filters</h2>
              <button onClick={() => setIsMobileOpen(false)}>
                <X />
              </button>
            </div>

            <FilterContent
              filters={filters}
              setFilters={setFilters}
              toggleMultiSelect={toggleMultiSelect}
              handleApply={handleApply}
              handleReset={handleReset}
              maxPriceLimit={maxPriceLimit}
              categoryOptions={categoryOptions}
            />
          </div>
        </div>
      )}
    </>
  );
}
