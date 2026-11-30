"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FaEye } from "react-icons/fa";
import toast from "react-hot-toast";

import { api } from "@/src/lib/api";
import CustomTable from "@/src/shared/components/CustomTable";
import TableSkeleton from "@/src/shared/components/TableSkeleton";

const formatMoney = (value) =>
  value === undefined || value === null || value === ""
    ? "—"
    : `$${Number(value).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString() : "—";

export default function PriceOrdersPage() {
  const router = useRouter();
  const [priceOrders, setPriceOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getPriceOrders = async () => {
      setLoading(true);

      try {
        const response = await api.get("/api/v1/price-orders");
        const result = response?.data?.data ?? response?.data ?? response;
        const records = Array.isArray(result)
          ? result
          : result?.priceOrders || result?.orders || result?.results || [];

        setPriceOrders(Array.isArray(records) ? records : []);
      } catch (error) {
        console.error("Error fetching price orders:", error);
        toast.error("Unable to load price orders");
        setPriceOrders([]);
      } finally {
        setLoading(false);
      }
    };

    getPriceOrders();
  }, []);

  const columns = [
    {
      header: "Date",
      accessor: "createdAt",
      width: 15,
      render: formatDate,
    },
    { header: "Customer", accessor: "name", width: 15 },
    { header: "Email", accessor: "email", width: 20 },
    { header: "Patch Type", accessor: "patchType", width: 15 },
    { header: "Quantity", accessor: "quantity", width: 10 },
    {
      header: "Affordability",
      accessor: "affordability",
      width: 12,
      render: formatMoney,
    },
    {
      header: "Total Amount",
      accessor: "totalAmount",
      width: 13,
      render: formatMoney,
    },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Price Orders</h1>
        <p className="mt-1 text-sm text-zinc-500">
          Affordability requests and custom patch quotes.
        </p>
      </header>

      {loading ? (
        <TableSkeleton
          rows={10}
          columns={columns.length}
        />
      ) : (
        <CustomTable
          columns={columns}
          data={priceOrders}
          actions={(row) => (
            <div className="flex items-center justify-center">
              <button
                type="button"
                aria-label={`View price order for ${row?.name || row?.email || "customer"}`}
                onClick={() => {
                  const slug = row?.slug || row?._id;
                  if (slug) {
                    router.push(
                      `/dashboard/price-orders/${encodeURIComponent(slug)}`,
                    );
                  }
                }}
                className="text-lg text-gray-700 transition hover:text-black"
              >
                <FaEye />
              </button>
            </div>
          )}
        />
      )}
    </div>
  );
}
