"use client";
import ProductCard from "../../../../shared/components/ProductCard";
import { PRODUCT_FAQS } from "../../../../mock-data/faqs-mock-data";
import CustomAccordian from "../../../../shared/components/CustomAccordian";
import { PRODUCT_DETAIL_PAGE_DATA } from "../../../../mock-data/product-data";
import Comparison from "../../../../shared/components/Comparission";
import { useParams } from "next/navigation";
import { api } from "@/src/lib/api";
import { useEffect, useState } from "react";
import LoadingWave from "../../../../shared/components/LoadingWave";
import parse from "html-react-parser";
import toast from "react-hot-toast";

import AverageReview from "../../../../shared/components/CustomerReview/AverageReview";
import ReviewByCard from "../../../../shared/components/CustomerReview/ReviewByCard";

export default function page() {
  const _data = PRODUCT_DETAIL_PAGE_DATA;
  const { slug } = useParams();

  const [data, setData] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState({
    backing: null,
    coverage: null,
    borderType: null,
  });
  const [formData, setFormData] = useState({
    width: "",
    height: "",
    quantity: "",
  });
  const [uploadedImage, setUploadedImage] = useState(null);
  const [quote, setQuote] = useState(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [orderForm, setOrderForm] = useState({
    name: "",
    phoneNumber: "",
    email: "",
    affordability: "",
  });

  const [loading, setLoading] = useState({
    fetching: false,
    submitting: false,
  });

  const findNearestKey = (value, keys) => {
    const numericKeys = keys
      .map((key) => Number(key))
      .filter((num) => !Number.isNaN(num));

    if (!numericKeys.length) return null;

    return numericKeys.reduce((closest, current) => {
      if (Math.abs(current - value) < Math.abs(closest - value)) {
        return current;
      }
      return closest;
    }, numericKeys[0]);
  };

  const getEachSubcatData = async (slug) => {
    setLoading((prev) => ({ ...prev, fetching: true }));
    const response = await api.get(`/api/v1/subcategory/${slug}`);
    setData(response.data);
    setLoading((prev) => ({ ...prev, fetching: false }));
  };

  useEffect(() => {
    getEachSubcatData(slug);
  }, [slug]);

  const handleOptionSelect = (key, item) => {
    setSelectedOptions((prev) => ({ ...prev, [key]: item }));
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOrderFormChange = (event) => {
    const { name, value } = event.target;
    setOrderForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUploadedImageChange = (file) => {
    setUploadedImage(file);
  };

  const buildSelectedOptionData = (option) => {
    if (!option) return null;

    return {
      title: option.title,
      slug: option.slug,
      image: option.image,
      price: Number(option.price || 0),
    };
  };

  const handleCalculatePrice = () => {
    const width = Number(formData.width);
    const height = Number(formData.height);
    const quantity = Number(formData.quantity);

    if (!data?.pricingChart || !width || !height || !quantity) {
      return;
    }

    const averageSize = (width + height) / 2;
    const sizeKey = findNearestKey(
      averageSize,
      Object.keys(data.pricingChart || {}),
    );

    if (!sizeKey) return;

    const quantityPricing = data.pricingChart[String(sizeKey)] || {};
    const qtyKey = findNearestKey(quantity, Object.keys(quantityPricing));

    if (!qtyKey || quantityPricing[String(qtyKey)] === undefined) {
      return;
    }

    const unitPrice = Number(quantityPricing[String(qtyKey)] || 0);
    const extraCost = ["backing", "coverage", "borderType"].reduce(
      (sum, key) => {
        const price = Number(selectedOptions[key]?.price || 0);
        return sum + (Number.isFinite(price) ? price : 0);
      },
      0,
    );

    const baseCost = unitPrice * quantity;
    const totalCost = baseCost + extraCost;

    const payload = {
      image: uploadedImage || data?.images?.[0] || null,
      backing: buildSelectedOptionData(selectedOptions.backing),
      coverage: buildSelectedOptionData(selectedOptions.coverage),
      borderType: buildSelectedOptionData(selectedOptions.borderType),
      product: {
        title: data?.title || "",
        slug: data?.slug || slug,
      },
      width: width,
      height: height,
      quantity: quantity,
      pricing: {
        averageSize,
        matchedSize: Number(sizeKey),
        quantityBucket: Number(qtyKey),
        unitPrice,
        baseCost,
        extraCost,
        totalCost,
      },
    };

    setQuote(payload);
    console.log("Calculated quote payload:", payload);
  };

  const handleRequestOrder = () => {
    if (!quote) return;
    setIsOrderModalOpen(true);
  };

  const handleSubmitOrder = async (event) => {
    event.preventDefault();

    if (!quote) return;

    setLoading((prev) => ({ ...prev, submitting: true }));

    const formPayload = new FormData();
    const plainPayload = {
      name: orderForm.name.trim(),
      phoneNumber: orderForm.phoneNumber.trim(),
      email: orderForm.email.trim(),
      affordability: orderForm.affordability.trim(),
      image: quote.image || "",
      product: {
        title: quote.product?.title || data?.title || "",
        slug: quote.product?.slug || data?.slug || slug,
      },
      backing: quote.backing || null,
      coverage: quote.coverage || null,
      borderType: quote.borderType || null,
      width: Number(quote.width),
      height: Number(quote.height),
      quantity: Number(quote.quantity),
      pricing: quote.pricing,
    };

    formPayload.append("name", plainPayload.name);
    formPayload.append("phoneNumber", plainPayload.phoneNumber);
    formPayload.append("email", plainPayload.email);
    formPayload.append("affordability", plainPayload.affordability);
    formPayload.append("image", plainPayload.image || "");
    formPayload.append("productTitle", plainPayload.product.title || "");
    formPayload.append("productSlug", plainPayload.product.slug || "");
    formPayload.append("backing", JSON.stringify(plainPayload.backing));
    formPayload.append("coverage", JSON.stringify(plainPayload.coverage));
    formPayload.append("borderType", JSON.stringify(plainPayload.borderType));
    formPayload.append("width", String(plainPayload.width));
    formPayload.append("height", String(plainPayload.height));
    formPayload.append("quantity", String(plainPayload.quantity));
    formPayload.append("pricing", JSON.stringify(plainPayload.pricing));

    try {
      const token = localStorage.getItem("authToken");
      const response = await fetch(
        `${
          process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000"
        }/api/v1/orders`,
        {
          method: "POST",
          body: formPayload,
          headers: {
            ...(token
              ? {
                  Authorization: `Bearer ${token}`,
                }
              : {}),
          },
        },
      );

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(
          errorData?.message || `HTTP error! status: ${response.status}`,
        );
      }

      toast.success("Order submitted successfully");
      setIsOrderModalOpen(false);
      setOrderForm({
        name: "",
        phoneNumber: "",
        email: "",
        affordability: "",
      });
    } catch (error) {
      console.error("Error submitting order:", error);

      toast.error(
        error instanceof Error ? error.message : "Unable to submit order",
      );
    } finally {
      setLoading((prev) => ({ ...prev, submitting: false }));
    }
  };

  return loading.fetching ? (
    <div>
      <LoadingWave />
    </div>
  ) : (
    <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8">
      <div className="mt-10">
        {data && (
          <ProductCard
            title={data?.title}
            shortDesc={data?.description}
            images={data?.images}
            artwork={uploadedImage}
            onArtworkChange={handleUploadedImageChange}
          />
        )}
      </div>

      <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="text-2xl font-semibold text-gray-900">
          Choose your options
        </h3>

        <div className="mt-6 space-y-8">
          {[
            { key: "backing", label: "Backings", items: data?.backings || [] },
            {
              key: "coverage",
              label: "Coverages",
              items: data?.coverages || [],
            },
            {
              key: "borderType",
              label: "Border Types",
              items: data?.borderTypes || [],
            },
          ].map((section) => (
            <div key={section.key}>
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-lg font-semibold text-gray-800">
                  {section.label}
                </h4>
                <span className="text-sm text-gray-500">
                  {section.items.length} available
                </span>
              </div>

              {section.items.length > 0 ? (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
                  {section.items.map((item) => {
                    const selected =
                      selectedOptions[section.key]?.slug === item.slug;

                    return (
                      <button
                        type="button"
                        key={item.slug || item.title}
                        onClick={() => handleOptionSelect(section.key, item)}
                        className={`rounded-2xl border p-3 text-left transition-all ${
                          selected
                            ? "border-blue-500 bg-blue-50 shadow-sm ring-2 ring-blue-100"
                            : "border-gray-200 bg-white hover:border-blue-300 hover:bg-gray-50"
                        }`}
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="mb-3 h-50 w-full rounded-xl object-cover"
                          />
                        ) : (
                          <div className="mb-3 flex h-20 w-full items-center justify-center rounded-xl bg-gray-100 text-xs text-gray-400">
                            No image
                          </div>
                        )}

                        <p className="font-medium text-gray-900">
                          {item.title}
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                          {item.price !== undefined
                            ? `Price: $${item.price}`
                            : "Price: N/A"}
                        </p>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  No {section.label.toLowerCase()} available.
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="text-2xl font-semibold text-gray-900">
          Customize order
        </h3>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Width
            </label>
            <input
              type="number"
              name="width"
              min="1"
              step="0.1"
              value={formData.width}
              onChange={handleFormChange}
              placeholder="Enter width"
              className="w-full rounded-xl border border-gray-300 px-3 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Height
            </label>
            <input
              type="number"
              name="height"
              min="1"
              step="0.1"
              value={formData.height}
              onChange={handleFormChange}
              placeholder="Enter height"
              className="w-full rounded-xl border border-gray-300 px-3 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Quantity
            </label>
            <input
              type="number"
              name="quantity"
              min="1"
              step="1"
              value={formData.quantity}
              onChange={handleFormChange}
              placeholder="Enter quantity"
              className="w-full rounded-xl border border-gray-300 px-3 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="button"
              onClick={handleCalculatePrice}
              className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Calculate Price
            </button>
          </div>
        </div>

        {quote && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-wide text-slate-500">
                  Estimated Quote
                </p>
                <h4 className="text-3xl font-bold text-slate-900">
                  ${quote.pricing.totalCost.toFixed(2)}
                </h4>
              </div>
              <div className="text-sm text-slate-600">
                <p>
                  Size match: {quote.pricing.matchedSize} in • Qty:{" "}
                  {quote.quantity}
                </p>
                <p>Unit price: ${quote.pricing.unitPrice.toFixed(2)}</p>
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-sm font-medium text-slate-500">Base cost</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">
                  ${quote.pricing.baseCost.toFixed(2)}
                </p>
              </div>
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-sm font-medium text-slate-500">
                  Selected add-ons
                </p>
                <p className="mt-2 text-xl font-semibold text-slate-900">
                  ${quote.pricing.extraCost.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-white p-4 shadow-sm">
              <h5 className="text-lg font-semibold text-slate-900">
                Included values
              </h5>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>Width: {quote.width} in</li>
                <li>Height: {quote.height} in</li>
                <li>Quantity: {quote.quantity}</li>
                <li>
                  Average size used: {quote.pricing.averageSize.toFixed(1)} in
                </li>
                {quote.backing && <li>Backing: {quote.backing.title}</li>}
                {quote.coverage && <li>Coverage: {quote.coverage.title}</li>}
                {quote.borderType && (
                  <li>Border Type: {quote.borderType.title}</li>
                )}
              </ul>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={handleRequestOrder}
                className="rounded-xl bg-emerald-600 px-6 py-3 font-medium text-white transition hover:bg-emerald-700"
              >
                Request Order
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="col-span-2 grid grid-cols-1 gap-10 lg:grid-cols-2 mt-10">
        <div>
          <h3 className="text-2xl font-semibold">Product Details</h3>

          <p className="mt-4 leading-7 text-gray-600">
            {data && parse(data?.productDetail)}
          </p>
        </div>

        <div>
          <CustomAccordian data={data?.faqs} />
        </div>
      </div>
      {/* text with image  */}
      <div className="col-span-2 grid grid-cols-1 gap-10 lg:grid-cols-2 mt-10">
        <div className="flex justify-center items-center">
          <div>
            <h3 className="font-bold text-4xl">
              You Upload Your Design We Turn it into a Woven Patch
            </h3>
            <p className="font-light mt-4">
              Once your artwork is uploaded, our team prepares it specifically
              for woven patch production, refining detail and layout to ensure
              crisp lines and a clean, tightly woven finish. You’ll have the
              option to review a proof before production begins, so you can see
              exactly how your woven patch will look before it’s made.
            </p>
          </div>
        </div>
        <div>
          <Comparison />
        </div>
      </div>
      {/* faqs */}
      <div className="mt-10">
        <CustomAccordian data={_data?.faqs} />
      </div>

      {isOrderModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
                  Request Order
                </p>
                <h3 className="mt-1 text-2xl font-bold text-slate-900">
                  Contact details
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsOrderModalOpen(false)}
                className="rounded-full border border-slate-200 px-2.5 py-1 text-sm text-slate-500 transition hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleSubmitOrder}
              className="mt-6 space-y-5"
            >
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={orderForm.name}
                  onChange={handleOrderFormChange}
                  placeholder="Enter your name"
                  required
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  value={orderForm.phoneNumber}
                  onChange={handleOrderFormChange}
                  placeholder="Enter your phone number"
                  required
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={orderForm.email}
                  onChange={handleOrderFormChange}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Your affordability
                </label>
                <input
                  type="text"
                  name="affordability"
                  value={orderForm.affordability}
                  onChange={handleOrderFormChange}
                  placeholder="Enter your budget / affordability"
                  required
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOrderModalOpen(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2.5 font-medium text-slate-700 transition hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading.submitting}
                  className="rounded-xl bg-emerald-600 px-5 py-2.5 font-medium text-white transition hover:bg-emerald-700"
                >
                  {loading.submitting ? "Submitting..." : "Submit Order"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <AverageReview />
      <ReviewByCard />
    </div>
  );
}
