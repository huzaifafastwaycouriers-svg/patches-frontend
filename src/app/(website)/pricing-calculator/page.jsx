"use client";
import { useEffect, useState } from "react";
import DimensionSlider from "../../../shared/components/DimensionSlider";
import SingleImageUploader from "../../../shared/components/SingleImageUploader";
import { api } from "@/src/lib/api";
import toast from "react-hot-toast";

const OPTION_GROUPS = [
  { key: "backings", label: "Backing" },
  { key: "borderTypes", label: "Border" },
  { key: "coverages", label: "Coverage" },
];

const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(value) || 0);

const findNearestKey = (value, keys) => {
  const numericKeys = keys.map(Number).filter((key) => Number.isFinite(key));

  if (!numericKeys.length) return null;

  return numericKeys.reduce((closest, current) =>
    Math.abs(current - value) < Math.abs(closest - value) ? current : closest,
  );
};

export default function PricingCalculatorPage() {
  const [patchTypes, setPatchTypes] = useState([]);
  const [selectedPatchType, setSelectedPatchType] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [width, setWidth] = useState(null);
  const [height, setHeight] = useState(null);
  const [quantity, setQuantity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAffordabilityModalOpen, setIsAffordabilityModalOpen] =
    useState(false);
  const [isSubmittingAffordability, setIsSubmittingAffordability] =
    useState(false);
  const [affordabilityImageError, setAffordabilityImageError] = useState("");
  const [affordabilityForm, setAffordabilityForm] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    affordability: "",
    image: null,
  });

  useEffect(() => {
    const getPatchTypes = async () => {
      try {
        const response = await api.get("/api/v1/patch-types");
        const result = response?.data ?? response;
        const categories = Array.isArray(result)
          ? result
          : (result?.data ?? result?.patchTypes ?? []);

        setPatchTypes(Array.isArray(categories) ? categories : []);
      } catch (error) {
        console.error("Error fetching patch categories:", error);
        toast.error("Unable to load patch categories");
      } finally {
        setLoading(false);
      }
    };

    getPatchTypes();
  }, []);

  const handleCategorySelect = (category) => {
    setSelectedPatchType(category);
    setSelectedOptions({});
    setWidth(3);
    setHeight(3);
    setQuantity(null);
  };

  const handleOptionSelect = (groupKey, option) => {
    setSelectedOptions((current) => ({
      ...current,
      [groupKey]: current[groupKey]?.slug === option.slug ? null : option,
    }));
  };

  const availableGroups = OPTION_GROUPS.map((group) => ({
    ...group,
    options: Array.isArray(selectedPatchType?.[group.key])
      ? selectedPatchType[group.key]
      : [],
  })).filter((group) => group.options.length > 0);

  const optionsComplete = availableGroups.every(
    (group) => selectedOptions[group.key],
  );
  const chart = selectedPatchType?.pricingChart || {};
  const averageSize = width && height ? (width + height) / 2 : null;
  const sizeKey = averageSize
    ? findNearestKey(averageSize, Object.keys(chart))
    : null;
  const quantityPricing = sizeKey ? chart[String(sizeKey)] || {} : {};
  const quantityTiers = Object.keys(quantityPricing)
    .map(Number)
    .filter(Number.isFinite)
    .sort((first, second) => first - second);
  const baseUnitPrice =
    quantity !== null ? Number(quantityPricing[String(quantity)]) : null;
  const addOnUnitPrice = OPTION_GROUPS.reduce(
    (total, group) => total + Number(selectedOptions[group.key]?.price || 0),
    0,
  );
  const hasEstimate =
    Boolean(selectedPatchType) &&
    optionsComplete &&
    Boolean(width) &&
    Boolean(height) &&
    quantity !== null &&
    Number.isFinite(baseUnitPrice);
  const netUnitPrice = hasEstimate ? baseUnitPrice + addOnUnitPrice : null;
  const orderTotal = hasEstimate ? netUnitPrice * quantity : null;

  const handleAffordabilitySubmit = async (event) => {
    event.preventDefault();

    if (!hasEstimate) return;
    if (!(affordabilityForm.image instanceof File)) {
      setAffordabilityImageError("Please upload an image.");
      return;
    }

    setAffordabilityImageError("");
    setIsSubmittingAffordability(true);

    const formData = new FormData();
    formData.append("name", affordabilityForm.name.trim());
    formData.append("email", affordabilityForm.email.trim());
    formData.append("phoneNumber", affordabilityForm.phoneNumber.trim());
    formData.append("affordability", affordabilityForm.affordability);
    formData.append("image", affordabilityForm.image);
    formData.append(
      "patchType",
      selectedPatchType.title ||
        selectedPatchType.name ||
        selectedPatchType.slug,
    );
    formData.append(
      "dimension",
      `${width.toFixed(2)} x ${height.toFixed(2)} inches`,
    );
    formData.append("width", String(width));
    formData.append("height", String(height));
    formData.append("border", selectedOptions.borderTypes?.title || "");
    formData.append("backing", selectedOptions.backings?.title || "");
    formData.append("coverage", selectedOptions.coverages?.title || "");
    formData.append("quantity", String(quantity));
    formData.append("basePrice", String(baseUnitPrice));
    formData.append("totalAmount", String(orderTotal));

    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(
        `${
          process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
        }/api/v1/price-orders`,
        {
          method: "POST",
          body: formData,
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        },
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.message || `HTTP error! status: ${response.status}`,
        );
      }

      toast.success("Affordability request submitted successfully");
      setIsAffordabilityModalOpen(false);
      setAffordabilityForm({
        name: "",
        email: "",
        phoneNumber: "",
        affordability: "",
        image: null,
      });
    } catch (error) {
      console.error("Error submitting affordability request:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to submit affordability request",
      );
    } finally {
      setIsSubmittingAffordability(false);
    }
  };

  return (
    <main className="mx-auto mt-10 max-w-360 px-3 pb-16 md:px-6 lg:px-10">
      <header className="mb-8 max-w-4xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-red-600">
          Direct factory estimate
        </p>
        <h1 className="text-3xl font-bold text-[#1A1C1C] md:text-4xl">
          Pricing Calculator
        </h1>
        <p className="mt-3 text-base leading-7 text-[#5D5E61]">
          Choose your patch type, options, dimensions, and order quantity to see
          your estimated production price.
        </p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-5">
          <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm md:p-7">
            <GenericTitle
              indexNo="01"
              headingTitle="Choose Patch Category"
            />
            {loading ? (
              <p className="py-6 text-sm text-gray-500">
                Loading patch categories...
              </p>
            ) : patchTypes.length ? (
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {patchTypes.map((category) => {
                  const categoryId = category._id || category.slug;
                  const image =
                    category.coverImage ||
                    category.image ||
                    category.images?.[0];
                  const isSelected =
                    (selectedPatchType?._id || selectedPatchType?.slug) ===
                    categoryId;

                  return (
                    <button
                      key={categoryId}
                      type="button"
                      onClick={() => handleCategorySelect(category)}
                      aria-pressed={isSelected}
                      className={`overflow-hidden rounded-md border text-left transition-colors ${
                        isSelected
                          ? "border-red-600 ring-1 ring-red-600"
                          : "border-gray-200 hover:border-gray-400"
                      }`}
                    >
                      {image ? (
                        <img
                          src={image}
                          alt=""
                          className="h-32 w-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-24 items-center border-b border-gray-100 bg-gray-50 px-4">
                          <span className="text-2xl font-semibold text-gray-300">
                            {(category.title || "P").slice(0, 1).toUpperCase()}
                          </span>
                        </div>
                      )}
                      <span className="block p-3">
                        <span className="block text-sm font-bold text-gray-900">
                          {category.title || category.name || category.slug}
                        </span>
                        {category.description && (
                          <span className="mt-1 line-clamp-2 block text-xs leading-5 text-gray-500">
                            {category.description}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <p className="py-6 text-sm text-gray-500">
                No patch categories are available right now.
              </p>
            )}
          </section>

          {selectedPatchType && (
            <>
              <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm md:p-7">
                <GenericTitle
                  indexNo="02"
                  headingTitle="Choose Your Options"
                />
                {availableGroups.length ? (
                  <div className="space-y-6">
                    {availableGroups.map((group) => (
                      <div key={group.key}>
                        <h3 className="mb-3 text-sm font-semibold text-gray-800">
                          {group.label}
                        </h3>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {group.options.map((option) => {
                            const optionId = option.slug || option._id;
                            const isSelected =
                              selectedOptions[group.key]?.slug === option.slug;

                            return (
                              <OptionCard
                                key={optionId}
                                title={option.title}
                                price={`${formatPrice(option.price)} / patch`}
                                isSelected={isSelected}
                                onClick={() =>
                                  handleOptionSelect(group.key, option)
                                }
                              />
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">
                    This category has no additional options.
                  </p>
                )}
              </section>

              {optionsComplete && (
                <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm md:p-7">
                  <GenericTitle
                    indexNo="03"
                    headingTitle="Set Patch Dimensions"
                  />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <DimensionSlider
                      key={`${selectedPatchType._id || selectedPatchType.slug}-width`}
                      label="Width (Inches)"
                      initialValue={3}
                      min={1}
                      max={13}
                      step={0.5}
                      onChange={(value) => {
                        setWidth(value);
                        setQuantity(null);
                      }}
                    />
                    <DimensionSlider
                      key={`${selectedPatchType._id || selectedPatchType.slug}-height`}
                      label="Height (Inches)"
                      initialValue={3}
                      min={1}
                      max={13}
                      step={0.5}
                      onChange={(value) => {
                        setHeight(value);
                        setQuantity(null);
                      }}
                    />
                  </div>
                  <p className="mt-4 text-xs text-gray-500">
                    Pricing size is based on the average of width and height.
                  </p>
                </section>
              )}

              {optionsComplete && width && height && (
                <section className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm md:p-7">
                  <GenericTitle
                    indexNo="04"
                    headingTitle="Choose Order Quantity"
                  />
                  {quantityTiers.length ? (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {quantityTiers.map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setQuantity(tier)}
                          aria-pressed={quantity === tier}
                          className={`rounded border p-3 text-left transition-colors ${
                            quantity === tier
                              ? "border-2 border-red-600"
                              : "border-gray-200 hover:border-gray-400"
                          }`}
                        >
                          <span className="block text-sm font-bold text-gray-900">
                            {tier.toLocaleString()} pcs
                          </span>
                          <span className="mt-1 block text-xs text-gray-500">
                            {formatPrice(quantityPricing[String(tier)])} / ea
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">
                      Pricing tiers are not available for this category.
                    </p>
                  )}
                </section>
              )}
            </>
          )}
        </div>

        <aside className="lg:sticky lg:top-6">
          <section className="overflow-hidden rounded-lg border border-gray-300 bg-white shadow-sm">
            <div className="border-b border-gray-200 px-5 py-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-500">
                Calculated estimate
              </p>
              <h2 className="mt-1 text-lg font-semibold text-gray-900">
                Live Production Rate
              </h2>
            </div>

            {hasEstimate ? (
              <div className="p-5">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <span className="text-sm text-gray-600">
                    {selectedPatchType.title}
                  </span>
                  <span className="rounded bg-red-50 px-2 py-1 text-[10px] font-bold uppercase text-red-600">
                    Direct factory
                  </span>
                </div>
                <dl className="space-y-3 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-gray-500">Dimensions</dt>
                    <dd className="text-right font-medium text-gray-800">
                      {width.toFixed(2)}&quot; × {height.toFixed(2)}&quot; (
                      {sizeKey}&quot; class)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-gray-500">Batch run</dt>
                    <dd className="font-medium text-gray-800">
                      {quantity.toLocaleString()} pieces
                    </dd>
                  </div>
                  {OPTION_GROUPS.map((group) => {
                    const selected = selectedOptions[group.key];
                    if (!selected) return null;

                    return (
                      <div
                        key={group.key}
                        className="flex justify-between gap-3"
                      >
                        <dt className="text-gray-500">{group.label}</dt>
                        <dd className="text-right font-medium text-gray-800">
                          {selected.title}
                        </dd>
                      </div>
                    );
                  })}
                </dl>

                <div className="my-4 border-t border-dashed border-gray-300" />
                <dl className="space-y-2 text-xs">
                  <div className="flex justify-between gap-3 text-gray-600">
                    <dt>Base unit rate</dt>
                    <dd>{formatPrice(baseUnitPrice)}</dd>
                  </div>
                  <div className="flex justify-between gap-3 text-gray-600">
                    <dt>Selected add-ons / unit</dt>
                    <dd>+{formatPrice(addOnUnitPrice)}</dd>
                  </div>
                  <div className="flex justify-between gap-3 border-t border-gray-100 pt-2 font-semibold text-gray-900">
                    <dt>Net unit price</dt>
                    <dd className="text-red-600">
                      {formatPrice(netUnitPrice)} / patch
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 border-t border-gray-200 pt-4">
                  <div className="flex items-end justify-between gap-3">
                    <span className="text-sm font-semibold text-gray-900">
                      Total order investment
                    </span>
                    <span className="text-2xl font-bold text-gray-900">
                      {formatPrice(orderTotal)}
                    </span>
                  </div>
                  <p className="mt-2 text-[10px] leading-4 text-gray-500">
                    Estimate includes selected options and quantity pricing.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsAffordabilityModalOpen(true)}
                  className="mt-5 w-full rounded-md bg-red-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                >
                  Whats your affordability
                </button>
              </div>
            ) : (
              <div className="px-5 py-8 text-center">
                <p className="text-sm font-medium text-gray-700">
                  Your estimate will appear here
                </p>
                <p className="mt-2 text-xs leading-5 text-gray-500">
                  Select a category, its available options, dimensions, and
                  quantity to calculate your price.
                </p>
              </div>
            )}
          </section>
        </aside>
      </div>

      {isAffordabilityModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              !isSubmittingAffordability
            ) {
              setIsAffordabilityModalOpen(false);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="affordability-modal-title"
            className="my-auto w-full max-w-lg rounded-lg bg-white p-5 shadow-xl sm:p-7"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="affordability-modal-title"
                  className="text-xl font-bold text-gray-900"
                >
                  What’s your affordability?
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Share your details and artwork to request a tailored quote.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close dialog"
                disabled={isSubmittingAffordability}
                onClick={() => setIsAffordabilityModalOpen(false)}
                className="rounded p-1 text-2xl leading-none text-gray-500 hover:bg-gray-100 hover:text-gray-800 disabled:opacity-50"
              >
                &times;
              </button>
            </div>

            <form
              onSubmit={handleAffordabilitySubmit}
              className="space-y-4"
            >
              {[
                { name: "name", label: "Name", type: "text" },
                { name: "email", label: "Email", type: "email" },
                { name: "phoneNumber", label: "Phone number", type: "tel" },
                {
                  name: "affordability",
                  label: "Your affordability in amount",
                  type: "number",
                },
              ].map(({ name, label, type }) => (
                <label
                  key={name}
                  className="block"
                >
                  <span className="mb-1.5 block text-sm font-medium text-gray-700">
                    {label}
                  </span>
                  <input
                    type={type}
                    name={name}
                    required
                    min={type === "number" ? "0" : undefined}
                    step={type === "number" ? "0.01" : undefined}
                    value={affordabilityForm[name]}
                    onChange={(event) =>
                      setAffordabilityForm((current) => ({
                        ...current,
                        [name]: event.target.value,
                      }))
                    }
                    className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
                  />
                </label>
              ))}

              <div>
                <SingleImageUploader
                  label="Upload Image"
                  value={affordabilityForm.image}
                  onChange={(image) => {
                    setAffordabilityForm((current) => ({ ...current, image }));
                    if (image) setAffordabilityImageError("");
                  }}
                />
                {affordabilityImageError && (
                  <p className="mt-1 text-xs text-red-600">
                    {affordabilityImageError}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmittingAffordability}
                className="w-full rounded-md bg-red-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmittingAffordability ? "Submitting..." : "Submit request"}
              </button>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

const GenericTitle = ({ indexNo, headingTitle }) => {
  return (
    <div className="flex items-center justify-between pb-6 mb-6 border-b border-gray-100">
      <div className="flex items-center gap-3">
        <span className="flex items-center justify-center w-7 h-7 rounded-full bg-black text-white text-xs font-semibold">
          {indexNo}
        </span>
        <h2 className="text-lg md:text-xl font-bold text-gray-900 tracking-tight">
          {headingTitle}
        </h2>
      </div>
    </div>
  );
};

function OptionCard({
  title,
  price,
  description,
  isSelected = false,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-md p-4 text-left transition-all ${
        isSelected
          ? "border-2 border-red-600 bg-white shadow-xs"
          : "border border-gray-200 bg-white hover:border-gray-300"
      }`}
    >
      {/* Title & Price Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-bold text-gray-900">{title}</span>

          {/* Red Check Icon (Only visible when selected) */}
          {isSelected && (
            <svg
              className="h-3.5 w-3.5 fill-red-600"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </div>

        {/* Price Tag */}
        <span
          className={`text-xs font-semibold ${
            isSelected ? "text-red-600" : "text-gray-600"
          }`}
        >
          {price}
        </span>
      </div>

      {/* Description */}
      {/* <p className="mt-2 text-xs leading-relaxed text-gray-500">
        {description}
      </p> */}
    </button>
  );
}
