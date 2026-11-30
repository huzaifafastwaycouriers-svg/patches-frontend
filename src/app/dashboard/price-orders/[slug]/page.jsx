"use client";

import { api } from "@/src/lib/api";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const PRICE_ORDER_STATUSES = [
  "New",
  "Contacted",
  "Artwork Review",
  "Quoted",
  "Proof Sent",
  "Proof Revision",
  "Proof Approved",
  "In Production",
  "Shipped",
  "Delivered",
  "On Hold",
  "Closed",
  "Cancelled",
];

const formatMoney = (value) =>
  value === undefined || value === null || value === ""
    ? "Not provided"
    : `$${Number(value).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;

const displayValue = (value) => {
  if (value === undefined || value === null || value === "") {
    return "Not provided";
  }

  if (typeof value === "object") {
    return value.title || value.name || value.slug || "Not provided";
  }

  return value;
};

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-gray-100 py-3 last:border-0">
      <dt className="text-sm text-gray-500">{label}</dt>
      <dd className="text-right text-sm font-semibold text-gray-900">
        {displayValue(value)}
      </dd>
    </div>
  );
}

export default function PriceOrderDetailPage() {
  const { slug } = useParams();
  const [priceOrder, setPriceOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    if (!slug) return;

    const getPriceOrder = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(
          `/api/v1/price-orders/${encodeURIComponent(slug)}`,
        );
        const result = response?.data?.data ?? response?.data ?? response;
        const record = result?.priceOrder || result?.order || result;
        setPriceOrder(Array.isArray(record) ? record[0] || null : record);
      } catch (requestError) {
        console.error("Error fetching price order:", requestError);
        setError("Unable to load this price order.");
      } finally {
        setLoading(false);
      }
    };

    getPriceOrder();
  }, [slug]);

  const updateStatus = async (status) => {
    if (!slug || !status || status === priceOrder?.status) return;

    setUpdatingStatus(true);
    try {
      await api.patch(
        `/api/v1/price-orders/${encodeURIComponent(slug)}/status`,
        { status },
      );
      setPriceOrder((current) => ({ ...current, status }));
      toast.success(`Price order status updated to ${status}`);
    } catch (requestError) {
      console.error("Error updating price order status:", requestError);
      toast.error(
        requestError?.message || "Unable to update price order status",
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  if (loading) {
    return (
      <p className="py-12 text-center text-sm text-gray-500">
        Loading price order...
      </p>
    );
  }

  if (error || !priceOrder) {
    return (
      <div className="mx-auto max-w-4xl space-y-5">
        <Link
          href="/dashboard/price-orders"
          className="text-sm font-semibold text-gray-600 hover:text-gray-900"
        >
          Back to price orders
        </Link>
        <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error || "Price order not found."}
        </p>
      </div>
    );
  }

  const patchType = displayValue(priceOrder.patchType);
  const dimensions =
    priceOrder.dimension ||
    (priceOrder.width && priceOrder.height
      ? `${priceOrder.width} x ${priceOrder.height} inches`
      : "Not provided");

  return (
    <main className="mx-auto max-w-5xl space-y-6">
      <Link
        href="/dashboard/price-orders"
        className="text-sm font-semibold text-gray-600 hover:text-gray-900"
      >
        Back to price orders
      </Link>

      <header className="flex flex-col gap-2 border-b border-gray-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-red-600">
            Price order details
          </p>
          <h1 className="mt-1 text-3xl font-bold text-gray-900">{patchType}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm text-gray-500">
            Slug: {priceOrder.slug || slug}
          </p>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            Status
            <select
              value={priceOrder.status || "New"}
              onChange={(event) => updateStatus(event.target.value)}
              disabled={updatingStatus}
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 disabled:cursor-wait disabled:opacity-60"
            >
              {!PRICE_ORDER_STATUSES.includes(priceOrder.status) &&
                priceOrder.status && (
                  <option value={priceOrder.status}>{priceOrder.status}</option>
                )}
              {PRICE_ORDER_STATUSES.map((status) => (
                <option
                  key={status}
                  value={status}
                >
                  {status}
                </option>
              ))}
            </select>
            {updatingStatus && (
              <span className="text-xs text-gray-500">Saving...</span>
            )}
          </label>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <section className="rounded-lg border border-gray-200 bg-white p-5 md:p-6">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              Customer and patch
            </h2>
            <dl>
              <DetailRow
                label="Customer name"
                value={priceOrder.name}
              />
              <DetailRow
                label="Email"
                value={priceOrder.email}
              />
              <DetailRow
                label="Phone number"
                value={priceOrder.phoneNumber}
              />
              <DetailRow
                label="Patch type"
                value={patchType}
              />
              <DetailRow
                label="Dimensions"
                value={dimensions}
              />
              <DetailRow
                label="Quantity"
                value={priceOrder.quantity}
              />
              <DetailRow
                label="Backing"
                value={priceOrder.backing}
              />
              <DetailRow
                label="Border"
                value={priceOrder.border}
              />
              <DetailRow
                label="Coverage"
                value={priceOrder.coverage}
              />
              <DetailRow
                label="Submitted"
                value={
                  priceOrder.createdAt
                    ? new Date(priceOrder.createdAt).toLocaleString()
                    : "Not provided"
                }
              />
            </dl>
          </section>

          {priceOrder.image && (
            <section className="rounded-lg border border-gray-200 bg-white p-5 md:p-6">
              <h2 className="mb-4 text-lg font-semibold text-gray-900">
                Uploaded artwork
              </h2>
              <a
                href={priceOrder.image}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={priceOrder.image}
                  alt={`${patchType} artwork`}
                  className="max-h-120 w-full rounded-md bg-gray-50 object-contain"
                />
              </a>
            </section>
          )}
        </div>

        <aside className="h-fit rounded-lg bg-gray-950 p-6 text-white">
          <h2 className="text-sm font-semibold text-gray-300">Price summary</h2>
          <dl className="mt-5 space-y-4">
            <div className="flex justify-between gap-3 text-sm text-gray-300">
              <dt>Affordability</dt>
              <dd>{formatMoney(priceOrder.affordability)}</dd>
            </div>
            <div className="flex justify-between gap-3 text-sm text-gray-300">
              <dt>Base price</dt>
              <dd>{formatMoney(priceOrder.basePrice)}</dd>
            </div>
            <div className="flex items-end justify-between gap-3 border-t border-gray-700 pt-4">
              <dt className="font-semibold">Total amount</dt>
              <dd className="text-2xl font-bold text-white">
                {formatMoney(priceOrder.totalAmount)}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </main>
  );
}
