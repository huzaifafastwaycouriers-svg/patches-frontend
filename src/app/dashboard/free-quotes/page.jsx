"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaEye } from "react-icons/fa";

import { api } from "@/src/lib/api";
import CustomTable from "@/src/shared/components/CustomTable";
import TableSkeleton from "@/src/shared/components/TableSkeleton";
import AreYouSureModal from "@/src/shared/Modal/AreYouSureModal";

const quoteStatuses = [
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

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString() : "—";

const formatBudget = (value) =>
  value === undefined || value === null || value === ""
    ? "—"
    : `$${Number(value).toLocaleString()}`;

const getFreeQuotes = (response) => {
  const payload = response?.data?.data ?? response?.data ?? response;

  if (Array.isArray(payload)) return payload;

  return (
    payload?.freeQuotes ||
    payload?.quotes ||
    payload?.results ||
    payload?.data ||
    []
  );
};

export default function FreeQuotesPage() {
  const [freeQuotes, setFreeQuotes] = useState([]);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [statusToConfirm, setStatusToConfirm] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFreeQuotes = async () => {
      setLoading(true);

      try {
        const response = await api.get("/api/v1/admin/free-quote");
        const records = getFreeQuotes(response);
        setFreeQuotes(Array.isArray(records) ? records : []);
      } catch (error) {
        console.error("Error fetching free quotes:", error);
        toast.error(error?.message || "Unable to load free quotes");
      } finally {
        setLoading(false);
      }
    };

    loadFreeQuotes();
  }, []);

  const updateQuoteStatus = async () => {
    if (!selectedQuote?._id || !statusToConfirm) return;

    setUpdatingStatus(true);

    try {
      await api.patch(
        `/api/v1/admin/free-quote/${encodeURIComponent(selectedQuote._id)}/status`,
        { status: statusToConfirm },
      );

      setFreeQuotes((currentQuotes) =>
        currentQuotes.map((quote) =>
          quote._id === selectedQuote._id
            ? { ...quote, status: statusToConfirm }
            : quote,
        ),
      );
      setSelectedQuote((currentQuote) =>
        currentQuote
          ? { ...currentQuote, status: statusToConfirm }
          : currentQuote,
      );
      toast.success(`Quote status changed to ${statusToConfirm}`);
    } catch (error) {
      toast.error(error?.message || "Unable to update quote status");
    } finally {
      setUpdatingStatus(false);
      setStatusToConfirm(null);
    }
  };

  const columns = [
    { header: "Date", accessor: "createdAt", width: 16, render: formatDate },
    { header: "Name", accessor: "name", width: 18 },
    { header: "Email", accessor: "email", width: 24 },
    { header: "Phone", accessor: "phoneNumber", width: 18 },
    { header: "Budget", accessor: "budget", width: 12, render: formatBudget },
    {
      header: "Status",
      accessor: "status",
      width: 12,
      render: (status) => {
        const value = status || "pending";
        const statusClasses = {
          pending: "bg-yellow-100 text-yellow-800",
          contacted: "bg-green-100 text-green-800",
          rejected: "bg-red-100 text-red-800",
        };

        return (
          <span
            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
              statusClasses[value] || "bg-gray-100 text-gray-700"
            }`}
          >
            {value}
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Free Quotes</h1>
        <p className="mt-1 text-sm text-gray-500">
          Customer requests for custom patch quotes.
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
          data={freeQuotes}
          actions={(quote) => (
            <div className="flex items-center justify-center">
              <button
                type="button"
                aria-label={`View quote from ${quote?.name || quote?.email || "customer"}`}
                title="View quote"
                onClick={() => setSelectedQuote(quote)}
                className="text-lg text-gray-700 transition-colors hover:text-black"
              >
                <FaEye />
              </button>
            </div>
          )}
        />
      )}

      {selectedQuote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="free-quote-modal-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white shadow-xl"
          >
            <header className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <h2
                id="free-quote-modal-title"
                className="text-xl font-semibold text-gray-900"
              >
                Free Quote Details
              </h2>
              <button
                type="button"
                onClick={() => setSelectedQuote(null)}
                aria-label="Close quote details"
                className="rounded px-2 py-1 text-2xl leading-none text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              >
                &times;
              </button>
            </header>

            <div className="grid gap-x-8 gap-y-5 p-6 sm:grid-cols-2">
              <Detail
                label="Name"
                value={selectedQuote.name}
              />
              <Detail
                label="Email"
                value={selectedQuote.email}
              />
              <Detail
                label="Phone Number"
                value={selectedQuote.phoneNumber}
              />
              <Detail
                label="Budget"
                value={formatBudget(selectedQuote.budget)}
              />
              <Detail
                label="Application"
                value={selectedQuote.application}
              />
              <div>
                <label
                  htmlFor="free-quote-status"
                  className="text-sm font-medium text-gray-500"
                >
                  Status
                </label>
                <select
                  id="free-quote-status"
                  value={selectedQuote.status || "New"}
                  onChange={(event) => {
                    if (
                      event.target.value !== (selectedQuote.status || "New")
                    ) {
                      setStatusToConfirm(event.target.value);
                    }
                  }}
                  className="mt-1 block w-full rounded border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  {selectedQuote.status &&
                    !quoteStatuses.includes(selectedQuote.status) && (
                      <option value={selectedQuote.status}>
                        {selectedQuote.status}
                      </option>
                    )}
                  {quoteStatuses.map((status) => (
                    <option
                      key={status}
                      value={status}
                    >
                      {status}
                    </option>
                  ))}
                </select>
              </div>
              <Detail
                label="Created"
                value={
                  selectedQuote.createdAt
                    ? new Date(selectedQuote.createdAt).toLocaleString()
                    : "—"
                }
              />
              <Detail
                label="Updated"
                value={
                  selectedQuote.updatedAt
                    ? new Date(selectedQuote.updatedAt).toLocaleString()
                    : "—"
                }
              />
              <div className="sm:col-span-2">
                <Detail
                  label="Comment"
                  value={selectedQuote.comment}
                />
              </div>
              <div className="sm:col-span-2">
                <p className="text-sm font-medium text-gray-500">Image</p>
                {selectedQuote.image ? (
                  <a
                    href={selectedQuote.image}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block"
                  >
                    <img
                      src={selectedQuote.image}
                      alt={`Design submitted by ${selectedQuote.name || "customer"}`}
                      className="max-h-72 max-w-full rounded border border-gray-200 object-contain"
                    />
                  </a>
                ) : (
                  <p className="mt-1 text-gray-900">—</p>
                )}
              </div>
            </div>
          </section>
        </div>
      )}

      {statusToConfirm && (
        <AreYouSureModal
          onClose={() => setStatusToConfirm(null)}
          onConfirm={updateQuoteStatus}
          loading={updatingStatus}
          message={`Are you sure you want to change this quote's status to ${statusToConfirm}?`}
        />
      )}
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="min-w-0">
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="mt-1 whitespace-pre-wrap wrap-break-word text-gray-900">
        {value || "—"}
      </p>
    </div>
  );
}
