"use client";

import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import { api } from "@/src/lib/api";
import CustomButton from "@/src/shared/components/CustomButton";
import { CustomDropDown } from "@/src/shared/components/CustomDropDown";

const sortKeys = (keys) =>
  keys.sort((first, second) => {
    const firstNumber = Number(first);
    const secondNumber = Number(second);

    if (Number.isFinite(firstNumber) && Number.isFinite(secondNumber)) {
      return firstNumber - secondNumber;
    }

    return first.localeCompare(second);
  });

export default function PricingChartPage() {
  const [patchTypes, setPatchTypes] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [draftChart, setDraftChart] = useState({});

  useEffect(() => {
    const getPatchTypes = async () => {
      setLoading(true);

      try {
        const response = await api.get("/api/v1/patch-types");
        const result = response?.data ?? response;
        const items = Array.isArray(result)
          ? result
          : (result?.data ?? result?.patchTypes ?? []);

        setPatchTypes(Array.isArray(items) ? items : []);
      } catch (error) {
        console.error("Error fetching pricing charts:", error);
        toast.error("Unable to load pricing charts");
        setPatchTypes([]);
      } finally {
        setLoading(false);
      }
    };

    getPatchTypes();
  }, []);

  const selectedPatchType = patchTypes.find(
    (patchType) => patchType.slug === selectedSlug,
  );
  const savedChart =
    selectedPatchType?.pricingChart &&
    typeof selectedPatchType.pricingChart === "object"
      ? selectedPatchType.pricingChart
      : {};
  const chart = Object.keys(draftChart).length > 0 ? draftChart : savedChart;
  const sizes = useMemo(() => sortKeys(Object.keys(chart)), [chart]);
  const quantities = useMemo(
    () =>
      sortKeys(
        Array.from(
          new Set(
            sizes.flatMap((size) =>
              chart[size] && typeof chart[size] === "object"
                ? Object.keys(chart[size])
                : [],
            ),
          ),
        ),
      ),
    [chart, sizes],
  );
  const options = patchTypes
    .filter((patchType) => patchType?.slug)
    .map((patchType) => ({
      label: `${patchType.title || patchType.slug} (${patchType.slug})`,
      value: patchType.slug,
    }));

  const handlePatchTypeSelect = (event) => {
    const slug = event.target.value;
    const patchType = patchTypes.find((item) => item.slug === slug);
    setSelectedSlug(slug);
    setDraftChart(
      Object.fromEntries(
        Object.entries(patchType?.pricingChart || {}).map(([size, prices]) => [
          size,
          Object.fromEntries(
            Object.entries(prices || {}).map(([quantity, price]) => [
              quantity,
              String(price),
            ]),
          ),
        ]),
      ),
    );
  };

  const handlePriceChange = (size, quantity, value) => {
    setDraftChart((current) => ({
      ...current,
      [size]: {
        ...current[size],
        [quantity]: value,
      },
    }));
  };

  const handleSave = async () => {
    if (!selectedPatchType) return;

    const patchTypeId = selectedPatchType._id || selectedPatchType.id;
    if (!patchTypeId) {
      toast.error("Unable to identify this patch type");
      return;
    }

    const pricingChart = {};
    for (const [size, prices] of Object.entries(chart)) {
      pricingChart[size] = {};
      for (const [quantity, value] of Object.entries(prices)) {
        const price = Number(value);
        if (value === "" || !Number.isFinite(price) || price < 0) {
          toast.error("Enter a valid non-negative price for every cell");
          return;
        }
        pricingChart[size][quantity] = price;
      }
    }

    setSaving(true);
    console.log(pricingChart);
    try {
      await api.patch(`/api/v1/admin/patch-types/pricing-chart`, {
        _id: selectedPatchType._id,
        pricingChart,
      });

      setPatchTypes((current) =>
        current.map((patchType) =>
          patchType.slug === selectedPatchType.slug
            ? { ...patchType, pricingChart }
            : patchType,
        ),
      );
      setDraftChart(
        Object.fromEntries(
          Object.entries(pricingChart).map(([size, prices]) => [
            size,
            Object.fromEntries(
              Object.entries(prices).map(([quantity, price]) => [
                quantity,
                String(price),
              ]),
            ),
          ]),
        ),
      );
      toast.success("Pricing chart saved successfully");
    } catch (error) {
      console.error("Error saving pricing chart:", error);
      toast.error(error.message || "Unable to save pricing chart");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Pricing Chart</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Select a patch type to view its size and quantity pricing.
        </p>
      </header>

      <div className="max-w-md">
        <CustomDropDown
          label="Patch type"
          name="patchType"
          options={options}
          value={selectedSlug}
          onChange={handlePatchTypeSelect}
          disabled={loading || options.length === 0}
          searchable
        />
      </div>

      {loading ? (
        <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-sm text-zinc-500">
          Loading pricing charts...
        </div>
      ) : selectedPatchType && sizes.length > 0 && quantities.length > 0 ? (
        <section
          aria-label={`${selectedPatchType.title || selectedPatchType.slug} pricing chart`}
          className="overflow-hidden rounded-xl border border-zinc-200 bg-white"
        >
          <div className="border-b border-zinc-200 px-5 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold text-zinc-900">
                  {selectedPatchType.title || selectedPatchType.slug}
                </h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Slug: {selectedPatchType.slug}
                </p>
              </div>
              <CustomButton
                type="button"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? "Saving..." : "Save pricing chart"}
              </CustomButton>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-left text-sm">
              <thead className="bg-zinc-50">
                <tr>
                  <th
                    scope="col"
                    className="sticky left-0 border-b border-r border-zinc-200 bg-zinc-50 px-4 py-3 font-semibold text-zinc-700"
                  >
                    Size (inches)
                  </th>
                  {quantities.map((quantity) => (
                    <th
                      key={quantity}
                      scope="col"
                      className="whitespace-nowrap border-b border-zinc-200 px-4 py-3 text-right font-semibold text-zinc-700"
                    >
                      {quantity} pcs
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizes.map((size) => (
                  <tr
                    key={size}
                    className="odd:bg-white even:bg-zinc-50/60"
                  >
                    <th
                      scope="row"
                      className="sticky left-0 border-r border-zinc-200 bg-inherit px-4 py-3 font-medium text-zinc-900"
                    >
                      {size}&quot;
                    </th>
                    {quantities.map((quantity) => (
                      <td
                        key={quantity}
                        className="whitespace-nowrap px-3 py-2 text-right"
                      >
                        <input
                          aria-label={`Price for size ${size} inches, quantity ${quantity}`}
                          type="number"
                          min="0"
                          step="any"
                          disabled={saving}
                          value={chart[size]?.[quantity] ?? ""}
                          onChange={(event) =>
                            handlePriceChange(
                              size,
                              quantity,
                              event.target.value,
                            )
                          }
                          className="w-24 rounded-md border border-zinc-300 px-2 py-1.5 text-right text-zinc-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : selectedPatchType ? (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-500">
          No pricing data is available for this patch type.
        </div>
      ) : !loading && options.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-8 text-center text-sm text-zinc-500">
          No patch types are available.
        </div>
      ) : null}
    </main>
  );
}
