"use client";

import { api } from "@/src/lib/api";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Clock3,
  ImageOff,
  Mail,
  Package,
  Pencil,
  Ruler,
  ShoppingBag,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import StatusPill from "../../../../shared/components/StatusPill.jsx";

const statusOptions = ["pending", "progress", "delivered", "returned"];

function parseValue(value, fallback = null) {
  if (!value) return fallback;
  if (typeof value !== "string") return value;

  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

function formatDate(value) {
  if (!value) return "Date unavailable";
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function formatMoney(value) {
  return `$${Number(value || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function DetailRow({ label, value }) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-slate-100 py-3 last:border-0">
      <span className="text-sm text-slate-500">{label}</span>
      <span className="text-right text-sm font-semibold text-slate-900">
        {value || "Not provided"}
      </span>
    </div>
  );
}

function OptionCard({ label, option }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
        {label}
      </p>
      <div className="mt-3 flex items-center gap-3">
        {option?.image ? (
          <Image
            src={option.image}
            alt={option.title || label}
            width={48}
            height={48}
            className="h-12 w-12 rounded-lg object-cover"
          />
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 text-slate-400">
            <Package size={18} />
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate font-semibold capitalize text-slate-900">
            {option?.title || "Not selected"}
          </p>
          <p className="truncate text-xs text-slate-500">
            {option?.slug || "No option slug"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const { _id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showPopover, setShowPopover] = useState(false);
  const [popoverLoading, setPopoverLoading] = useState(false);

  const getOrder = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get(`/api/v1/orders/${_id}`);
      setOrder(response?.data || null);
    } catch {
      setError("Unable to load order details.");
    } finally {
      setLoading(false);
    }
  };

  const editStatus = async (status) => {
    setPopoverLoading(true);
    try {
      await api.patch(`/api/v1/shipment/${_id}/status`, { status });
      setOrder((previous) => ({ ...previous, status }));
      setShowPopover(false);
    } catch {
      setError("Failed to update order status.");
    } finally {
      setPopoverLoading(false);
    }
  };

  useEffect(() => {
    if (_id) getOrder();
  }, [_id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 p-6 md:p-10">
        <div className="mx-auto max-w-6xl text-slate-600">
          Loading order details...
        </div>
      </div>
    );
  }

  const backing = parseValue(order?.backing);
  const coverage = parseValue(order?.coverage);
  const borderType = parseValue(order?.borderType);
  const pricing = parseValue(order?.pricing, {});
  const productTitle =
    order?.productTitle || order?.product?.title || "Custom order";
  const total = pricing?.totalCost ?? pricing?.baseCost ?? 0;

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-7">
        <Link
          href="/dashboard/orders"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition-colors hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to orders
        </Link>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Order details
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
              {productTitle}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <StatusPill status={order?.status || "pending"} />
              <span className="text-sm text-slate-500">
                #{order?._id || _id}
              </span>
              <span className="text-sm text-slate-400">
                {formatDate(order?.createdAt)}
              </span>
            </div>
          </div>

          <div className="relative">
            <button
              type="button"
              disabled={popoverLoading}
              onClick={() => setShowPopover((visible) => !visible)}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 disabled:opacity-50"
            >
              <Pencil size={15} />
              Update status
              <ChevronDown size={15} />
            </button>
            {showPopover && (
              <div className="absolute right-0 z-20 mt-2 w-44 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                {statusOptions.map((status) => (
                  <button
                    type="button"
                    key={status}
                    onClick={() => editStatus(status)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm capitalize text-slate-700 hover:bg-slate-50"
                  >
                    {status}
                    {order?.status === status && <Check size={15} />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(300px,1fr)]">
          <div className="space-y-6">
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="border-b border-slate-100 px-5 py-4 md:px-6">
                <div className="flex items-center gap-3">
                  <ShoppingBag
                    size={19}
                    className="text-slate-700"
                  />
                  <div>
                    <h2 className="font-semibold text-slate-950">
                      Custom patch
                    </h2>
                    <p className="text-sm text-slate-500">
                      Submitted configuration
                    </p>
                  </div>
                </div>
              </div>
              <div className="grid gap-6 p-5 md:grid-cols-[180px_1fr] md:p-6">
                <div className="relative aspect-square overflow-hidden rounded-xl bg-slate-100">
                  {order?.image ? (
                    <Image
                      src={order.image}
                      alt={productTitle}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-slate-400">
                      <ImageOff size={28} />
                    </div>
                  )}
                </div>
                <div className="grid gap-x-8 sm:grid-cols-2">
                  <DetailRow
                    label="Name"
                    value={order?.name}
                  />
                  <DetailRow
                    label="Phone Number"
                    value={order?.phoneNumber}
                  />
                  <DetailRow
                    label="Email"
                    value={order?.email}
                  />
                  <DetailRow
                    label="Quantity"
                    value={order?.quantity}
                  />
                  <DetailRow
                    label="Width"
                    value={`${order?.width || 0} in`}
                  />
                  <DetailRow
                    label="Height"
                    value={`${order?.height || 0} in`}
                  />
                  <DetailRow
                    label="Budget"
                    value={order?.affordability && `$${order.affordability}`}
                  />
                  <DetailRow
                    label="Size used"
                    value={pricing?.matchedSize && `${pricing.matchedSize} in`}
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
              <div className="mb-4 flex items-center gap-3">
                <Ruler
                  size={19}
                  className="text-slate-700"
                />
                <h2 className="font-semibold text-slate-950">Patch options</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <OptionCard
                  label="Backing"
                  option={backing}
                />
                <OptionCard
                  label="Coverage"
                  option={coverage}
                />
                <OptionCard
                  label="Border"
                  option={borderType}
                />
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <section className="rounded-2xl bg-slate-950 p-6 text-white">
              <div className="flex items-center gap-3 text-slate-300">
                <Clock3 size={18} />
                <p className="text-sm font-semibold">Pricing summary</p>
              </div>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between text-slate-300">
                  <span>Unit price</span>
                  <span>{formatMoney(pricing?.unitPrice)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Base cost</span>
                  <span>{formatMoney(pricing?.baseCost)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Options</span>
                  <span>{formatMoney(pricing?.extraCost)}</span>
                </div>
                <div className="my-4 h-px bg-slate-700" />
                <div className="flex items-end justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-3xl font-bold">
                    {formatMoney(total)}
                  </span>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
              <div className="mb-4 flex items-center gap-3">
                <Mail
                  size={18}
                  className="text-slate-700"
                />
                <h2 className="font-semibold text-slate-950">
                  Customer contact
                </h2>
              </div>
              <p className="break-all text-sm font-semibold text-slate-900">
                {order?.email || "Not provided"}
              </p>
              <p className="mt-2 text-xs text-slate-500">
                We will use this address for order updates.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
